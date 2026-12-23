/**
 * Submit changed canonical URLs to IndexNow (api.indexnow.org).
 *
 * SAFETY DEFAULTS:
 * - Defaults to DRY RUN — never sends a live POST unless `--submit` is passed.
 * - Reads ONLY changed offer slugs from `data/offer-history.json` or an explicit
 *   `--git-range <from..to>` diff, excluding `needs_review` / non-canonical URLs.
 * - Refuses to dump all ~8,500 sitemap URLs unless `--all-sitemap` is explicitly
 *   passed.
 *
 * Usage:
 *   npx tsx scripts/submit-indexnow.ts                         # dry-run from data/offer-history.json
 *   npx tsx scripts/submit-indexnow.ts --git-range HEAD~1..HEAD
 *   npx tsx scripts/submit-indexnow.ts --submit                # live POST changed URLs only
 *   npx tsx scripts/submit-indexnow.ts --all-sitemap --submit  # explicit full-sitemap bulk submit
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { loadOffersFromDisk } from '../src/lib/data/nodeLoader.ts';

const HOST = 'thefreestack.com';
const ORIGIN = `https://${HOST}`;
const KEY = '3a935cd4f7ef47108870148a6a182b9d';
const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`;
const SITEMAP_INDEX_URL = `${ORIGIN}/sitemap.xml`;
const ENDPOINT = 'https://api.indexnow.org/IndexNow';
const BATCH_SIZE = 10_000;
const SLUG_RE = /^[a-z0-9-]{1,140}$/;

const SHOULD_SUBMIT = process.argv.includes('--submit') && !process.argv.includes('--dry-run');
const ALL_SITEMAP = process.argv.includes('--all-sitemap');

function readArg(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  return idx >= 0 ? process.argv[idx + 1] : undefined;
}

function parseLocs(xml: string): string[] {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, '&'));
}

async function collectAllSitemapUrls(): Promise<string[]> {
  const indexRes = await fetch(SITEMAP_INDEX_URL);
  if (!indexRes.ok) throw new Error(`Sitemap index fetch failed: HTTP ${indexRes.status}`);
  const indexXml = await indexRes.text();
  if (!indexXml.includes('<sitemapindex')) {
    return parseLocs(indexXml);
  }
  const urls: string[] = [];
  for (const childUrl of parseLocs(indexXml)) {
    const childRes = await fetch(childUrl);
    if (!childRes.ok) throw new Error(`Sitemap child fetch failed (${childUrl}): HTTP ${childRes.status}`);
    urls.push(...parseLocs(await childRes.text()));
  }
  return urls;
}

function collectChangedSlugsFromHistory(rootDir: string): string[] {
  const historyPath = path.join(rootDir, 'data', 'offer-history.json');
  if (!fs.existsSync(historyPath)) return [];
  const raw = JSON.parse(fs.readFileSync(historyPath, 'utf8')) as {
    entries?: Record<string, unknown[]>;
  };
  if (!raw || typeof raw.entries !== 'object' || !raw.entries) return [];
  return Object.keys(raw.entries).filter((s) => SLUG_RE.test(s));
}

function collectChangedSlugsFromGitRange(range: string): string[] {
  if (!/^[a-zA-Z0-9._^~/-]+\.\.[a-zA-Z0-9._^~/-]+$/.test(range)) {
    throw new Error(`Invalid --git-range format: ${range}`);
  }
  const diff = execFileSync('git', ['diff', '-U0', range, '--', 'data/offers'], {
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
  });
  const slugs = new Set<string>();
  for (const match of diff.matchAll(/^[+-].*"slug"\s*:\s*"([a-z0-9-]+)"/gm)) {
    slugs.add(match[1]);
  }
  return [...slugs];
}

export function filterIndexableOfferUrls(
  candidateSlugs: readonly string[],
  verifiedSlugSet: ReadonlySet<string>
): string[] {
  const unique = new Set<string>();
  for (const slug of candidateSlugs) {
    if (!SLUG_RE.test(slug)) continue;
    if (!verifiedSlugSet.has(slug)) continue;
    unique.add(`${ORIGIN}/offer/${slug}`);
  }
  return [...unique].sort();
}

async function main(): Promise<void> {
  const rootDir = process.cwd();
  const gitRange = readArg('--git-range');

  let urls: string[] = [];
  let sourceLabel = '';

  if (ALL_SITEMAP) {
    urls = (await collectAllSitemapUrls()).filter((u) => u.startsWith(`${ORIGIN}/`));
    sourceLabel = `full sitemap (${SITEMAP_INDEX_URL})`;
  } else {
    const offers = loadOffersFromDisk(rootDir);
    const verifiedSlugs = new Set(
      offers.filter((o) => o.verification.status === 'verified').map((o) => o.identity.slug)
    );
    const changedSlugs = gitRange
      ? collectChangedSlugsFromGitRange(gitRange)
      : collectChangedSlugsFromHistory(rootDir);
    urls = filterIndexableOfferUrls(changedSlugs, verifiedSlugs);
    sourceLabel = gitRange ? `git diff ${gitRange}` : 'data/offer-history.json';
  }

  // Explicit targeted paths (comma-separated, same-origin only) merged into the
  // batch — e.g. new hub/stack pages a git-diff of data/offers cannot express.
  const explicitPaths = (readArg('--paths') ?? '')
    .split(',')
    .map((p) => p.trim())
    .filter((p) => p.startsWith('/') && !p.includes('..') && !p.includes('?') && !p.includes('#'));
  if (explicitPaths.length > 0) {
    const extraUrls = explicitPaths.map((p) => `${ORIGIN}${p}`);
    urls = [...new Set([...urls, ...extraUrls])].sort();
    sourceLabel += ` + --paths (${extraUrls.length})`;
  }

  console.log(`[submit-indexnow] source=${sourceLabel}`);
  console.log(`[submit-indexnow] prepared ${urls.length} canonical verified URL(s)`);
  if (urls.length > 0) {
    console.log(`[submit-indexnow] sample: ${urls.slice(0, 5).join(', ')}`);
  }

  if (!SHOULD_SUBMIT) {
    console.log('[submit-indexnow] dry run (default) — pass --submit to POST to IndexNow.');
    return;
  }

  if (urls.length === 0) {
    console.log('[submit-indexnow] zero changed URLs to submit — exiting cleanly.');
    return;
  }

  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    const batch = urls.slice(i, i + BATCH_SIZE);
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: batch }),
    });
    const body = (await res.text()).slice(0, 500);
    console.log(
      `[submit-indexnow] batch ${Math.floor(i / BATCH_SIZE) + 1}: ${batch.length} URLs -> HTTP ${res.status} ${body}`
    );
    if (res.status !== 200 && res.status !== 202) {
      process.exit(1);
    }
  }
  console.log('[submit-indexnow] done.');
}

const isDirectRun =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv[1]?.endsWith('submit-indexnow.ts');

if (isDirectRun) {
  main().catch((err) => {
    console.error('[submit-indexnow] Failed:', err);
    process.exit(1);
  });
}
