/**
 * Catalog counts quoted in human-facing SEO copy.
 *
 * `data/site-facts.json` is the machine-readable source consumed by discovery
 * endpoints; this module is the typed copy source for titles, descriptions and
 * on-page prose. `seoAndAiVisibility.test.ts` asserts these values match both
 * `site-facts.json` and the catalog on disk, so a data refresh fails the suite
 * instead of silently shipping a stale claim.
 */
export const CATALOG_TOTAL_OFFERS = 8_470;
export const CATALOG_VERIFIED_OFFERS = 8_273;
export const CATALOG_NEEDS_REVIEW_OFFERS = 197;
export const CATALOG_NO_CARD_OFFERS = 8_439;

export const formatCatalogCount = (value: number): string => value.toLocaleString('en-US');

/** Homepage <title>, also used as the client-side SPA document title. */
export const HOME_TITLE = 'FreeStack — Free Dev Tools, AI, MCP, APIs & More';

export const HOME_DESCRIPTION = `Discover ${formatCatalogCount(
  CATALOG_TOTAL_OFFERS
)} free AI APIs, MCP servers, public APIs, cloud tiers, and databases. ${formatCatalogCount(
  CATALOG_NO_CARD_OFFERS
)} require no credit card. Compare limits and official docs.`;

export const EXPLORE_TITLE = `Explore ${formatCatalogCount(
  CATALOG_TOTAL_OFFERS
)} Free Dev Tools, AI & APIs | FreeStack`;

export const EXPLORE_DESCRIPTION = `Filter ${formatCatalogCount(
  CATALOG_TOTAL_OFFERS
)} free AI APIs, MCP servers, public APIs, cloud tiers, and databases by no-credit-card rules, pricing model, and verified limits.`;