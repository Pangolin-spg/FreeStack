import type { Category, CategoryColorToken, CategorySlug, Offer } from '../../types/resource.ts';
import {
  HOME_FAQ_ITEMS,
  buildOfferFaqItems,
  type SeoFaqItem,
} from './faqs.ts';
import { CATALOG_NO_CARD_OFFERS, formatCatalogCount } from './catalogStats.ts';

export { HOME_FAQ_ITEMS, buildOfferFaqItems };
export type { SeoFaqItem };

export interface SeoCollectionDefinition {
  slug: string;
  name: string;
  shortLabel: string;
  title: string;
  description: string;
  heroEyebrow: string;
  heroHeading: string;
  heroSummary: string;
  editorialIntro: string;
  /** Query string executed against `/api/offers` (without limit/offset/facets). */
  apiQueryString: string;
  /** Parent category slug if scoped to a single category. */
  parentCategory?: CategorySlug;
  /** Accent token class matching FreeStack's category palette. */
  accentColor: CategoryColorToken;
  /** High-intent global search phrases targeted by this hub. */
  keywords: string[];
  /** Slugs of closely related collection hubs for cross-linking. */
  relatedSlugs: string[];
  /** Concise, factual FAQ items rendered visibly and as FAQPage JSON-LD. */
  faqs: SeoFaqItem[];
  /** Predicate to determine whether an Offer belongs to this curated collection. */
  matchesOffer: (offer: Offer) => boolean;
}

export const SEO_COLLECTIONS: readonly SeoCollectionDefinition[] = [
  {
    slug: 'no-credit-card',
    name: 'No-Credit-Card Free Developer Tools',
    shortLabel: 'No Credit Card',
    title: 'Free Developer Tools Without Credit Card | FreeStack',
    description: `Compare ${formatCatalogCount(
      CATALOG_NO_CARD_OFFERS
    )} free developer tools, AI APIs, MCP servers, hosting tiers, and databases that require no credit card. Check each provider's limits.`,
    heroEyebrow: 'No-Card Stack',
    heroHeading: 'Free Developer Tools With No Credit Card Required',
    heroSummary:
      'Every listing on this page can be started without entering a debit or credit card. Compare real usage quotas, rate limits, and official provider docs side by side.',
    editorialIntro:
      'Many "free" cloud and AI plans ask for a credit card at signup. That can lead to surprise bills for students and solo builders. FreeStack checks card rules on official pricing pages. You can pick tools and launch apps with no billing risk.',
    apiQueryString: 'card=not_required&sort=relevance',
    accentColor: 'grass-green',
    keywords: [
      'free developer tools no credit card',
      'free tier without credit card',
      'always free developer stack',
      'free-for.dev alternative',
      'no card cloud hosting and apis',
    ],
    relatedSlugs: ['free-llm-apis', 'free-databases-no-card', 'always-free-cloud', 'no-api-key-apis'],
    faqs: [
      {
        question: 'Do these free developer tools really require no credit card?',
        answer:
          'Yes. Every resource in this collection is flagged as card_required: not_required based on provider documentation or open-source distribution so you can get started without adding a billing method.',
      },
      {
        question: 'How is FreeStack different from static GitHub lists like free-for.dev?',
        answer:
          'FreeStack structures every resource with filterable payment card rules, explicit usage quotas, pricing model labels, verification timestamps, and clickable links back to official HTTPS pricing documentation.',
      },
      {
        question: 'Are these permanent free tiers or temporary trials?',
        answer:
          'Each card clearly distinguishes permanently free tiers and open-source tools from limited-duration trials or promotional credits so you never get caught by a hidden paywall.',
      },
    ],
    matchesOffer: (o) => o.access.requirements.card_required === 'not_required',
  },
  {
    slug: 'no-api-key-apis',
    name: 'Free Public APIs With No API Key',
    shortLabel: 'No-API-Key APIs',
    title: 'Free Public APIs With No API Key Required | FreeStack',
    description:
      'Browse 1,150+ free public REST and JSON APIs that work with no API key or signup. Ideal for frontend demos, hackathons, and rapid prototypes.',
    heroEyebrow: 'Instant REST & JSON',
    heroHeading: 'Free Public APIs With No API Key Required',
    heroSummary:
      'Call live JSON and REST endpoints immediately without registration, OAuth handshakes, or secret rotation. Built for frontend demos, coding portfolios, and hackathons.',
    editorialIntro:
      'Finding reliable open APIs without authentication hurdles saves hours when prototyping dashboards, student assignments, or live frontend tutorials. This curated directory filters FreeStack’s 2,427 public APIs down to 1,151 endpoints tagged no-api-key across finance, government data, geocoding, weather, games, and developer utilities.',
    apiQueryString: 'category=apis-integrations&tag=no-api-key&sort=relevance',
    parentCategory: 'apis-integrations',
    accentColor: 'sky-blue',
    keywords: [
      'free public APIs no API key',
      'free REST APIs without authentication',
      'open JSON APIs for projects',
      'public-apis directory alternative',
      'no auth APIs for frontend',
    ],
    relatedSlugs: ['cors-enabled-apis', 'no-credit-card', 'free-llm-apis', 'always-free-cloud'],
    faqs: [
      {
        question: 'Can I use no-API-key public APIs without creating an account?',
        answer:
          'Yes. Endpoints tagged no-api-key allow direct HTTP requests without account signup or bearer tokens, making them ideal for quick prototypes, tutorials, and learning projects.',
      },
      {
        question: 'Can I call these APIs directly from browser JavaScript?',
        answer:
          'Many of them support browser CORS headers. If you need guaranteed client-side browser access without a proxy server, check our Free CORS-Enabled Public APIs collection.',
      },
      {
        question: 'Do free no-key APIs still have rate limits?',
        answer:
          'Yes, most public endpoints enforce IP-based fair-use rate limits to prevent abuse. Always cache responses where appropriate and review the official documentation linked on each resource page.',
      },
    ],
    matchesOffer: (o) =>
      o.classification.category === 'apis-integrations' &&
      o.classification.tags.includes('no-api-key'),
  },
  {
    slug: 'cors-enabled-apis',
    name: 'Free CORS-Enabled Public APIs',
    shortLabel: 'CORS-Enabled APIs',
    title: 'Free CORS-Enabled Public APIs for Web Apps | FreeStack',
    description:
      'Discover 1,090+ free CORS-enabled public APIs you can call directly from browser JavaScript, React, and Vue apps without a backend proxy.',
    heroEyebrow: 'Frontend-Ready APIs',
    heroHeading: 'Free CORS-Enabled Public APIs for Browser Apps',
    heroSummary:
      'Skip backend proxy boilerplate. Browse 1,099 free APIs with Cross-Origin Resource Sharing (CORS) enabled so fetch() works directly from React, Vue, Svelte, or static sites.',
    editorialIntro:
      'Nothing slows down a frontend project faster than hitting blocked cross-origin requests in the browser console. Every API listed here carries verified CORS support metadata so frontend engineers and students can query real data straight from static sites hosted on GitHub Pages, Cloudflare Pages, Netlify, or Vercel.',
    apiQueryString: 'category=apis-integrations&tag=cors-enabled&sort=relevance',
    parentCategory: 'apis-integrations',
    accentColor: 'sky-blue',
    keywords: [
      'free CORS enabled APIs',
      'browser friendly public APIs',
      'free APIs for React projects',
      'frontend public REST APIs',
      'APIs without CORS errors',
    ],
    relatedSlugs: ['no-api-key-apis', 'no-credit-card', 'always-free-cloud', 'free-databases-no-card'],
    faqs: [
      {
        question: 'Why does CORS support matter for public APIs?',
        answer:
          'Browsers block JavaScript fetch requests to third-party domains unless the API returns proper Access-Control-Allow-Origin headers. CORS-enabled APIs work directly from client-side code without needing a proxy server.',
      },
      {
        question: 'Are CORS-enabled APIs free for student and portfolio sites?',
        answer:
          'Yes. Every API in this collection offers free access, and you can combine it with no-credit-card static hosting to ship full portfolio apps for $0.',
      },
      {
        question: 'Which CORS APIs also require no API key?',
        answer:
          'Hundreds of listings overlap between CORS-enabled and no-api-key tags. Open any API detail page to inspect authentication requirements and official endpoint documentation.',
      },
    ],
    matchesOffer: (o) =>
      o.classification.category === 'apis-integrations' &&
      o.classification.tags.includes('cors-enabled'),
  },
  {
    slug: 'free-llm-apis',
    name: 'Free AI & LLM APIs (No Credit Card)',
    shortLabel: 'Free LLM APIs',
    title: 'Free AI & LLM APIs Without Credit Card | FreeStack',
    description:
      'Compare 67 free text, chat, reasoning, code, and vision LLM APIs with no credit card required. Check published quotas, context windows, and official docs.',
    heroEyebrow: 'Zero-Cost AI Inference',
    heroHeading: 'Free AI & LLM APIs With No Credit Card',
    heroSummary:
      'Compare free text, chat, reasoning, code, and vision LLM APIs and OpenAI-compatible gateways—with published RPM/TPM/RPD quotas and context windows where providers disclose them.',
    editorialIntro:
      'Building AI-powered apps, coding assistants, and RAG pipelines does not require an immediate API bill. This collection focuses strictly on text, chat, reasoning, code, and vision LLM APIs and inference gateways—including Gemini API, Groq, OpenRouter free models, Cloudflare Workers AI, and Hugging Face Inference. Dedicated image/video, audio/speech/music, and embedding models live in their own FreeStack multimodal collections.',
    apiQueryString:
      'category=ai-ml&card=not_required&sort=relevance&type=ai_model,api&excludeSubcategory=Audio%20%26%20Speech%20Models,Image%20%26%20Video%20Generation,Embeddings%20%26%20Rerankers',
    parentCategory: 'ai-ml',
    accentColor: 'bubblegum-pink',
    keywords: [
      'free AI API no credit card',
      'best free LLM API 2026',
      'free LLM API rate limits',
      'OpenAI compatible free API',
      'free text and vision LLM API',
    ],
    relatedSlugs: ['free-image-generation-apis', 'free-audio-speech-apis', 'free-embedding-apis', 'official-mcp-servers'],
    faqs: [
      {
        question: 'Which AI and LLM APIs offer a free tier with no credit card?',
        answer:
          'Several major inference providers—such as Google Gemini API free tier, Groq, OpenRouter free model endpoints, Hugging Face, and Cloudflare Workers AI—offer developer quotas without requiring a credit card upfront.',
      },
      {
        question: 'Are rate limits and context windows listed for each AI model?',
        answer:
          'Where providers publish them officially, FreeStack records requests-per-minute (RPM), daily quotas, token limits, and context windows directly from official docs. When a provider does not publish exact numbers, FreeStack leaves the figure unstated rather than guessing.',
      },
      {
        question: 'Can I use these free LLM APIs with OpenAI-compatible SDKs?',
        answer:
          'Many listed inference gateways and model routers expose OpenAI-compatible chat completion endpoints. Open any listing to check SDK compatibility and official documentation.',
      },
    ],
    matchesOffer: (o) =>
      o.classification.category === 'ai-ml' &&
      o.access.requirements.card_required === 'not_required' &&
      // Only actual text/chat/reasoning/code/vision LLM & inference API offers belong here;
      // audio, music, image/video, and embedding models stay in the AI & ML category.
      (o.classification.resource_type === 'ai_model' || o.classification.resource_type === 'api') &&
      o.classification.subcategory !== 'Audio & Speech Models' &&
      o.classification.subcategory !== 'Image & Video Generation' &&
      o.classification.subcategory !== 'Embeddings & Rerankers',
  },
  {
    slug: 'official-mcp-servers',
    name: 'Official MCP Servers Directory',
    shortLabel: 'Official MCP',
    title: 'Official MCP Servers for Claude & Cursor | FreeStack',
    description:
      'Explore 450+ official Model Context Protocol (MCP) servers maintained by providers for Claude Desktop, Cursor, Windsurf, and AI coding agents.',
    heroEyebrow: 'Model Context Protocol',
    heroHeading: 'Official MCP Servers Maintained by Providers',
    heroSummary:
      'Connect Claude Desktop, Cursor, Claude Code, and custom AI agents directly to first-party official MCP servers for GitHub, cloud providers, databases, security, and fintech tools.',
    editorialIntro:
      'Official MCP servers come straight from the tool maker. They get faster updates, safer login flows, and cleaner tool schemas than third-party wrappers. Browse over 450 official servers for local and cloud apps.',
    apiQueryString: 'category=mcp&official=1&sort=relevance',
    parentCategory: 'mcp',
    accentColor: 'tangerine',
    keywords: [
      'official MCP servers',
      'MCP servers directory',
      'Claude Desktop MCP servers',
      'Cursor MCP servers',
      'Claude Code MCP integrations',
    ],
    relatedSlugs: ['typescript-mcp-servers', 'python-mcp-servers', 'local-mcp-servers', 'cloud-mcp-servers'],
    faqs: [
      {
        question: 'What is an official MCP server?',
        answer:
          'An official Model Context Protocol (MCP) server is published and maintained by the original tool vendor or platform team rather than an independent third-party wrapper.',
      },
      {
        question: 'Which AI coding tools work with these MCP servers?',
        answer:
          'Standard MCP servers work with Claude Desktop, Claude Code, Cursor, Windsurf, VS Code MCP clients, and any custom agent framework implementing the Model Context Protocol.',
      },
      {
        question: 'Should I review permissions before connecting an MCP server?',
        answer:
          'Yes. Always inspect source repositories, OAuth scopes, and local filesystem permissions before giving any MCP server access to credentials or production systems.',
      },
    ],
    matchesOffer: (o) =>
      o.classification.category === 'mcp' &&
      (o.classification.tags.includes('official-implementation') || Boolean(o.metadata.featured)),
  },
  {
    slug: 'best-free-mcp-servers',
    name: 'Best Free MCP Servers',
    shortLabel: 'Best Free MCP',
    title: 'Best Free MCP Servers (2026) | FreeStack',
    description:
      'The best free MCP servers for Claude and Cursor in 2026: official implementations, no credit card required, ranked by verification recency and access rules.',
    heroEyebrow: 'Ranked & Verified',
    heroHeading: 'Best Free MCP Servers for Claude & Cursor',
    heroSummary:
      'Start with the MCP servers developers actually finish setting up: provider-maintained implementations first, no credit card to run them, and every listing rechecked against its official source.',
    editorialIntro:
      'Picking an MCP server is mostly about maintenance and access rules, not feature lists. This guide ranks free MCP servers by whether the provider maintains them directly, whether running them needs a payment card or only the underlying service\u2019s own free tier, and how recently each listing was verified against official documentation. Start from the top of the list, check the auth and transport notes on each detail page, and prefer official implementations for tools that can touch your filesystem, credentials, or production data.',
    apiQueryString: 'category=mcp&sort=relevance',
    parentCategory: 'mcp',
    accentColor: 'grass-green',
    keywords: [
      'best free MCP servers',
      'best MCP servers 2026',
      'top MCP servers for Claude',
      'MCP servers for Cursor',
      'free MCP servers no credit card',
    ],
    relatedSlugs: ['official-mcp-servers', 'typescript-mcp-servers', 'python-mcp-servers', 'local-mcp-servers'],
    faqs: [
      {
        question: 'What are the best free MCP servers in 2026?',
        answer:
          'The strongest free MCP servers are the ones maintained by the platform they connect to — provider-maintained implementations stay current with the underlying API and tool schemas. This list ranks verified servers by official-implementation status, card requirements, and verification recency, so the top entries are the safest starting points for Claude Desktop, Claude Code, and Cursor.',
      },
      {
        question: 'Do these MCP servers really need no credit card?',
        answer:
          'Each listing shows its payment card rule explicitly. Servers that are open-source and run locally need no card at all; servers that proxy a hosted SaaS inherit that service\u2019s free-tier and card rules, which are recorded on the detail page — unknown rules are labeled unknown, never guessed.',
      },
      {
        question: 'How does FreeStack rank these MCP servers?',
        answer:
          'Ranking combines provider-maintained (official) implementations first, then relevance to developer workflows, no-card access, and how recently the listing was checked against official HTTPS documentation. Sponsored placement is never sold, and every server links to its official source so you can audit the claim yourself.',
      },
    ],
    matchesOffer: (o) =>
      o.classification.category === 'mcp' && o.verification.status === 'verified',
  },
  {
    slug: 'typescript-mcp-servers',
    name: 'Free TypeScript MCP Servers',
    shortLabel: 'TypeScript MCP',
    title: 'Free TypeScript MCP Servers Directory | FreeStack',
    description:
      'Browse 2,740+ open-source TypeScript and Node.js MCP servers with local and cloud setup options, tool scopes, and direct GitHub sources.',
    heroEyebrow: 'Node.js & TypeScript',
    heroHeading: 'Free TypeScript & Node.js MCP Servers',
    heroSummary:
      'Explore 2,745 open-source TypeScript Model Context Protocol servers you can install via npx or deploy remotely for AI agents, developer tooling, browser automation, and databases.',
    editorialIntro:
      'TypeScript is the largest ecosystem in the Model Context Protocol community, making it fast to run servers locally with npx or deploy to Node.js and edge runtimes. Browse verified and community TypeScript MCP servers organized by use case and execution scope.',
    apiQueryString: 'category=mcp&lang=typescript&sort=relevance',
    parentCategory: 'mcp',
    accentColor: 'tangerine',
    keywords: [
      'TypeScript MCP servers',
      'Node.js MCP servers list',
      'npx MCP server directory',
      'open source MCP servers TypeScript',
      'free MCP servers for developers',
    ],
    relatedSlugs: ['python-mcp-servers', 'official-mcp-servers', 'local-mcp-servers', 'cloud-mcp-servers'],
    faqs: [
      {
        question: 'How do I run a TypeScript MCP server locally?',
        answer:
          'Most TypeScript MCP servers can be launched directly via npx or Node.js using stdio transport inside your Claude Desktop, Cursor, or VS Code MCP configuration file.',
      },
      {
        question: 'How many TypeScript MCP servers are indexed in FreeStack?',
        answer:
          'FreeStack indexes 2,745 TypeScript MCP servers spanning developer tools, search, databases, browser automation, finance, and productivity workflows.',
      },
      {
        question: 'Are TypeScript MCP servers free and open source?',
        answer:
          'The vast majority are free open-source repositories on GitHub; some connect to external SaaS APIs that have their own free or paid tiers, which are noted on each detail page.',
      },
    ],
    matchesOffer: (o) =>
      o.classification.category === 'mcp' && o.classification.tags.includes('lang:typescript'),
  },
  {
    slug: 'python-mcp-servers',
    name: 'Free Python MCP Servers',
    shortLabel: 'Python MCP',
    title: 'Free Python MCP Servers Directory | FreeStack',
    description:
      'Explore 1,610+ open-source Python MCP servers for AI agents, data workflows, databases, and automation with clear deployment scopes.',
    heroEyebrow: 'Python & FastMCP',
    heroHeading: 'Free Python MCP Servers for AI Agents',
    heroSummary:
      'Discover 1,610 open-source Python Model Context Protocol servers runnable via uvx or pip for data science, RAG knowledge bases, fintech, security, and local automation.',
    editorialIntro:
      'Python powers AI engineering, scientific computing, and data pipelines—and 1,610 MCP servers in FreeStack are written in Python (many built with FastMCP and runnable via uvx). Compare local and cloud-hosted Python MCP servers with direct links to source repos.',
    apiQueryString: 'category=mcp&lang=python&sort=relevance',
    parentCategory: 'mcp',
    accentColor: 'tangerine',
    keywords: [
      'Python MCP servers',
      'FastMCP servers list',
      'uvx MCP servers directory',
      'open source Python MCP tools',
      'AI agent Python MCP integrations',
    ],
    relatedSlugs: ['typescript-mcp-servers', 'official-mcp-servers', 'local-mcp-servers', 'free-llm-apis'],
    faqs: [
      {
        question: 'How do I install a Python MCP server?',
        answer:
          'Most modern Python MCP servers support zero-boilerplate execution with uvx or standard pip virtual environments, configured directly in your MCP client JSON file.',
      },
      {
        question: 'What categories are strongest in Python MCP servers?',
        answer:
          'Python excels in data extraction, knowledge and memory graphs, finance and market analysis, database connectors, scientific tools, and AI agent orchestration.',
      },
      {
        question: 'Do Python MCP servers run on macOS, Linux, and Windows?',
        answer:
          'Most pure-Python servers are cross-platform across macOS, Linux, and Windows. Check the OS tags and official repo README on each server detail page.',
      },
    ],
    matchesOffer: (o) =>
      o.classification.category === 'mcp' && o.classification.tags.includes('lang:python'),
  },
  {
    slug: 'local-mcp-servers',
    name: 'Local MCP Servers (Privacy-First)',
    shortLabel: 'Local MCP',
    title: 'Local MCP Servers for macOS, Linux & Win | FreeStack',
    description:
      'Find 2,850+ free local Model Context Protocol (MCP) servers you can run privately on macOS, Linux, and Windows with Claude or Cursor.',
    heroEyebrow: 'Local Stdio Runtime',
    heroHeading: 'Free Local MCP Servers You Run on Your Machine',
    heroSummary:
      'Run 2,856 local MCP servers directly on your laptop or workstation for private file access, git workflows, local databases, browser automation, and offline developer tooling.',
    editorialIntro:
      'Local MCP servers run on your own computer over stdio. Your files stay private and never go through a hosted relay. Browse 2,856 local servers for macOS, Linux, and Windows.',
    apiQueryString: 'category=mcp&scope=local&sort=relevance',
    parentCategory: 'mcp',
    accentColor: 'tangerine',
    keywords: [
      'local MCP servers',
      'private stdio MCP servers',
      'macOS Linux Windows MCP servers',
      'self-hosted MCP servers list',
      'offline AI agent MCP tools',
    ],
    relatedSlugs: ['cloud-mcp-servers', 'official-mcp-servers', 'typescript-mcp-servers', 'python-mcp-servers'],
    faqs: [
      {
        question: 'What is the difference between local and cloud MCP servers?',
        answer:
          'Local MCP servers execute as a process on your own computer over stdio, giving direct access to local files, CLI tools, and local databases. Cloud MCP servers run remotely over HTTPS/SSE.',
      },
      {
        question: 'Are local MCP servers free to run?',
        answer:
          'Yes. Running a local MCP server process costs $0, though individual servers that wrap external SaaS APIs may require an API key for that upstream service.',
      },
      {
        question: 'Which operating systems are supported?',
        answer:
          'FreeStack tags local MCP servers for macOS, Linux, and Windows compatibility so you can filter directly inside the MCP category.',
      },
    ],
    matchesOffer: (o) =>
      o.classification.category === 'mcp' && o.classification.tags.includes('scope:local'),
  },
  {
    slug: 'cloud-mcp-servers',
    name: 'Remote & Cloud MCP Servers',
    shortLabel: 'Cloud MCP',
    title: 'Remote & Cloud MCP Servers Directory | FreeStack',
    description:
      'Discover 2,600+ hosted and cloud-ready MCP servers for connecting AI coding agents to APIs, databases, fintech, and developer workflows.',
    heroEyebrow: 'Remote & Cloud Agents',
    heroHeading: 'Cloud & Remote MCP Servers Directory',
    heroSummary:
      'Browse 2,608 cloud-capable MCP servers designed to integrate AI assistants with remote SaaS APIs, cloud platforms, observability stacks, CRM tools, and hosted data sources.',
    editorialIntro:
      'Cloud-scoped MCP servers bridge AI agents directly to hosted infrastructure, SaaS APIs, and team workflows without manual local runtime dependencies. Compare official and open-source cloud MCP servers across 20+ specialized subcategories.',
    apiQueryString: 'category=mcp&scope=cloud&sort=relevance',
    parentCategory: 'mcp',
    accentColor: 'tangerine',
    keywords: [
      'cloud MCP servers',
      'remote MCP servers directory',
      'hosted MCP servers list',
      'SSE and HTTP MCP servers',
      'SaaS MCP integrations',
    ],
    relatedSlugs: ['local-mcp-servers', 'official-mcp-servers', 'always-free-cloud', 'free-llm-apis'],
    faqs: [
      {
        question: 'When should I choose a cloud MCP server over a local one?',
        answer:
          'Choose cloud MCP servers when your AI assistant connects to remote SaaS tools, shared team workspaces, or web-based agent platforms where local stdio processes cannot run.',
      },
      {
        question: 'Can I host open-source cloud MCP servers on free tiers?',
        answer:
          'Yes. Many TypeScript and Python MCP servers deploy cleanly onto always-free serverless platforms like Cloudflare Workers, Fly.io, or Render free tiers.',
      },
      {
        question: 'How does FreeStack mark official cloud MCP servers?',
        answer:
          'Official vendor-maintained servers are highlighted in our Official MCP Servers collection and tagged with official-implementation.',
      },
    ],
    matchesOffer: (o) =>
      o.classification.category === 'mcp' && o.classification.tags.includes('scope:cloud'),
  },
  {
    slug: 'free-databases-no-card',
    name: 'Free Databases & Backend (No Credit Card)',
    shortLabel: 'Free Databases',
    title: 'Free Databases & Backend Without Card | FreeStack',
    description:
      'Compare free PostgreSQL, MySQL, Redis, MongoDB, and serverless backend tiers that need no credit card, with exact storage and row limits.',
    heroEyebrow: 'Zero-Cost Data Layer',
    heroHeading: 'Free Databases & Serverless Backends (No Card)',
    heroSummary:
      'Ship production backends for $0. Compare free PostgreSQL, SQLite edge databases, Redis caches, MongoDB Atlas, vector stores, and BaaS platforms with no credit card required.',
    editorialIntro:
      'Choosing a database free tier requires looking beyond marketing headlines—pausing rules, row/storage caps, bandwidth quotas, and credit card gates all matter. FreeStack compares verified no-card database and backend providers side by side.',
    apiQueryString: 'category=databases-backend&card=not_required&sort=relevance',
    parentCategory: 'databases-backend',
    accentColor: 'grass-green',
    keywords: [
      'free PostgreSQL database no credit card',
      'free serverless database 2026',
      'free Redis and MongoDB hosting',
      'free backend hosting for side projects',
      'Supabase Neon Turso free tier limits',
    ],
    relatedSlugs: ['always-free-cloud', 'no-credit-card', 'free-llm-apis', 'no-api-key-apis'],
    faqs: [
      {
        question: 'What are the best free PostgreSQL databases with no credit card?',
        answer:
          'Popular no-card PostgreSQL tiers include Supabase, Neon, and Aiven free plans—each with different storage, compute-hour, and inactivity pause rules documented on FreeStack.',
      },
      {
        question: 'Do free database tiers pause after inactivity?',
        answer:
          'Some hosted free tiers auto-pause idle projects after 7 days or enforce monthly active compute hour caps. FreeStack highlights inactivity and quota restrictions on each offer detail page.',
      },
      {
        question: 'Are vector databases and Redis caches included?',
        answer:
          'Yes. This collection covers relational SQL, NoSQL document stores, serverless Redis/KV caches, auth backends, and vector databases for AI apps.',
      },
    ],
    matchesOffer: (o) =>
      o.classification.category === 'databases-backend' &&
      o.access.requirements.card_required === 'not_required',
  },
  {
    slug: 'always-free-cloud',
    name: 'Always-Free Cloud Hosting & Serverless',
    shortLabel: 'Always-Free Cloud',
    title: 'Always-Free Cloud Hosting & Serverless | FreeStack',
    description:
      'Compare always-free cloud hosting, edge workers, static sites, and serverless platforms with verified monthly quotas and payment card rules.',
    heroEyebrow: 'Deploy for $0/mo',
    heroHeading: 'Always-Free Cloud Hosting & Serverless Platforms',
    heroSummary:
      'Deploy websites, APIs, containers, and edge functions without expiring 30-day trials. Compare permanent free tiers and open-source hosting options with clear bandwidth limits.',
    editorialIntro:
      'Many cloud providers advertise "$300 free credits" that vanish after 30 to 90 days. This collection filters out temporary trials to surface always-free cloud hosting, static site hosts, edge compute platforms, and serverless tiers you can rely on long term.',
    apiQueryString: 'category=cloud-hosting&pricing=free_tier,completely_free,open_source&sort=relevance',
    parentCategory: 'cloud-hosting',
    accentColor: 'daylight',
    keywords: [
      'always free cloud hosting',
      'free static and serverless hosting',
      'Cloudflare Pages Vercel Netlify free limits',
      'free backend hosting 2026',
      'permanent free tier cloud platforms',
    ],
    relatedSlugs: ['free-databases-no-card', 'no-credit-card', 'cors-enabled-apis', 'student-no-edu'],
    faqs: [
      {
        question: 'What does "always-free" cloud hosting mean?',
        answer:
          'Always-free tiers renew their monthly bandwidth, build minute, or request quotas indefinitely rather than expiring after a 14-day or 30-day promotional trial.',
      },
      {
        question: 'Do any always-free cloud providers still ask for a credit card?',
        answer:
          'Some hyperscalers (like AWS, GCP, or Oracle Cloud Always Free) require identity verification with a payment card, while platforms like Cloudflare Pages, Vercel Hobby, Netlify, and GitHub Pages require no card. Each card rule is labeled explicitly.',
      },
      {
        question: 'Can I host full-stack Node.js or Python apps for free?',
        answer:
          'Yes. Compare serverless function platforms, edge workers, and container hosts in this collection alongside free databases to run full-stack apps at $0.',
      },
    ],
    matchesOffer: (o) =>
      o.classification.category === 'cloud-hosting' &&
      (o.classification.pricing_model === 'free_tier' ||
        o.classification.pricing_model === 'completely_free' ||
        o.classification.pricing_model === 'open_source'),
  },
  {
    slug: 'student-no-edu',
    name: 'Free Student Developer Tools Without .edu Email',
    shortLabel: 'Student (No .edu)',
    title: 'Free Student Dev Tools Without .edu Email | FreeStack',
    description:
      'Discover free developer tools, cloud tiers, courses, and packs students can claim immediately without needing a university .edu email address.',
    heroEyebrow: 'Open Student Stack',
    heroHeading: 'Free Student Developer Tools Without a .edu Email',
    heroSummary:
      'No university .edu email? No problem. Browse student-friendly developer tools, IDEs, cloud credits, and learning packs that accept alternative verification or open signup.',
    editorialIntro:
      'Many students study at schools or bootcamps without a .edu email. FreeStack separates .edu-only perks from open student tools. Learners anywhere can claim real dev tools for free.',
    apiQueryString: 'category=student-benefits&verify=not_required&sort=relevance',
    parentCategory: 'student-benefits',
    accentColor: 'sunshine-yellow',
    keywords: [
      'student developer tools without edu email',
      'GitHub Student Developer Pack alternatives',
      'free developer tools for students worldwide',
      'student cloud credits no edu email',
      'free software for college students',
    ],
    relatedSlugs: ['no-credit-card', 'always-free-cloud', 'free-databases-no-card', 'free-llm-apis'],
    faqs: [
      {
        question: 'Can I get free developer tools as a student without a .edu email?',
        answer:
          'Yes. Every offer in this collection either accepts standard global signup without academic verification or supports alternative student proof rather than requiring a US .edu domain.',
      },
      {
        question: 'What if I DO have a university Student ID or .edu email?',
        answer:
          'Visit the main Student Benefits hub to unlock exclusive academic packs including GitHub Student Developer Pack, JetBrains Education licenses, and student cloud credits.',
      },
      {
        question: 'Are free computer science courses also included on FreeStack?',
        answer:
          'Yes. Visit our Learning Hub for 119+ free university courses, interactive web development curriculums, open technical books, and career roadmaps with zero paywalls.',
      },
    ],
    matchesOffer: (o) =>
      o.classification.category === 'student-benefits' &&
      o.eligibility.student_access !== 'exclusive' &&
      (o.classification.tags.includes('No Student ID Required') ||
        o.eligibility.student_access === 'eligible'),
  },
  {
    slug: 'free-image-generation-apis',
    name: 'Free Image & Video Generation APIs',
    shortLabel: 'Image & Video APIs',
    title: 'Free Image & Video Generation APIs & Models | FreeStack',
    description:
      'Compare verified free image and video generation models and APIs, including FLUX, SDXL, and open multimodal endpoints with documented card rules.',
    heroEyebrow: 'Free Multimodal Vision',
    heroHeading: 'Free Image & Video Generation APIs & Models',
    heroSummary:
      'Generate images, illustrations, vectors, and short video clips with free-tier APIs and open-weight models—separated cleanly from text LLM APIs.',
    editorialIntro:
      'Image and video models carry different rate limits, licensing rules, and hardware needs than chat LLMs. This collection gathers FreeStack’s verified Image & Video Generation listings so you can compare free quotas, card rules, and official documentation in one place.',
    apiQueryString: 'category=ai-ml&subcategory=Image%20%26%20Video%20Generation&sort=relevance',
    parentCategory: 'ai-ml',
    accentColor: 'bubblegum-pink',
    keywords: [
      'free image generation API',
      'free FLUX API no credit card',
      'free AI video generation API',
      'free text to image API',
    ],
    relatedSlugs: ['free-llm-apis', 'free-audio-speech-apis', 'free-embedding-apis', 'no-credit-card'],
    faqs: [
      {
        question: 'Which free image generation models are listed here?',
        answer:
          'Every listing in this collection belongs to the Image & Video Generation subcategory under AI & ML, covering free-tier APIs and open-weight generators checked against official HTTPS links.',
      },
      {
        question: 'Why are image generators separated from the Free LLM APIs collection?',
        answer:
          'Image and video generation endpoints use per-image or compute-credit quotas rather than text tokens per minute, so separating them keeps the Free LLM APIs guide focused on chat, reasoning, code, and vision-understanding APIs.',
      },
      {
        question: 'Are these free image APIs safe for commercial projects?',
        answer:
          'Licensing varies by model and host. Open each listing and verify the linked official terms before using generated images in commercial products.',
      },
    ],
    matchesOffer: (o) =>
      o.classification.category === 'ai-ml' &&
      o.classification.subcategory === 'Image & Video Generation',
  },
  {
    slug: 'free-audio-speech-apis',
    name: 'Free Audio, Speech, TTS & Music APIs',
    shortLabel: 'Audio & Speech APIs',
    title: 'Free Audio, Speech, TTS, ASR & Music APIs | FreeStack',
    description:
      'Browse verified free text-to-speech (TTS), speech-to-text (ASR), voice, and music generation APIs with documented free quotas and official source links.',
    heroEyebrow: 'Free Voice & Audio AI',
    heroHeading: 'Free Audio, Speech, TTS & Music Generation APIs',
    heroSummary:
      'Build voice agents, transcription pipelines, and audio tools using free-tier Whisper ASR, TTS, voice cloning, and music models.',
    editorialIntro:
      'Audio models are billed by seconds, minutes, or characters rather than chat tokens. This dedicated hub organizes FreeStack’s Audio & Speech Models so builders can inspect official docs, payment card requirements, and free limits separately from text LLMs.',
    apiQueryString: 'category=ai-ml&subcategory=Audio%20%26%20Speech%20Models&sort=relevance',
    parentCategory: 'ai-ml',
    accentColor: 'bubblegum-pink',
    keywords: [
      'free TTS API',
      'free Whisper ASR API',
      'free speech to text API',
      'free AI music generation API',
    ],
    relatedSlugs: ['free-llm-apis', 'free-image-generation-apis', 'free-embedding-apis', 'no-credit-card'],
    faqs: [
      {
        question: 'What types of audio models are included?',
        answer:
          'This collection includes every FreeStack listing in Audio & Speech Models: text-to-speech (TTS), automatic speech recognition (ASR / transcription), and music/audio generation models and APIs.',
      },
      {
        question: 'Do free TTS and transcription APIs require a credit card?',
        answer:
          'Card rules are listed explicitly on each offer page using provider documentation. Whenever official docs leave a rule ambiguous, FreeStack marks it unknown rather than guessing.',
      },
      {
        question: 'Can I pair these audio APIs with a free LLM API?',
        answer:
          'Yes. Combine any ASR/TTS model here with a text model from our Free LLM APIs collection to build zero-cost voice assistants and transcription workflows.',
      },
    ],
    matchesOffer: (o) =>
      o.classification.category === 'ai-ml' &&
      o.classification.subcategory === 'Audio & Speech Models',
  },
  {
    slug: 'free-embedding-apis',
    name: 'Free Embedding & Reranker APIs',
    shortLabel: 'Embeddings & Rerankers',
    title: 'Free Text Embedding & Reranker APIs for RAG | FreeStack',
    description:
      'Compare verified free text embedding and reranker APIs and open-weight models for semantic search, RAG pipelines, and vector databases.',
    heroEyebrow: 'Free RAG Infrastructure',
    heroHeading: 'Free Embedding & Reranker APIs for Search & RAG',
    heroSummary:
      'Power semantic search, retrieval-augmented generation (RAG), and document clustering with free-tier embedding and reranking models.',
    editorialIntro:
      'Embeddings and rerankers are the retrieval backbone of RAG systems, with different token caps and pricing models than chat completions. This collection isolates FreeStack’s verified Embeddings & Rerankers entries and pairs naturally with our free vector-capable database collection.',
    apiQueryString: 'category=ai-ml&subcategory=Embeddings%20%26%20Rerankers&sort=relevance',
    parentCategory: 'ai-ml',
    accentColor: 'bubblegum-pink',
    keywords: [
      'free embedding API',
      'free reranker API',
      'free RAG embeddings',
      'free text embedding model',
    ],
    relatedSlugs: ['free-llm-apis', 'free-databases-no-card', 'free-image-generation-apis', 'free-audio-speech-apis'],
    faqs: [
      {
        question: 'Which free embedding and reranker models are included?',
        answer:
          'Every listing in this collection belongs to the Embeddings & Rerankers subcategory under AI & ML, including hosted free APIs and open-weight embedding/reranking models.',
      },
      {
        question: 'Why are embeddings separated from text chat LLMs?',
        answer:
          'Embedding endpoints output numeric vectors for indexing and similarity search, not conversational text. Separating them helps developers compare RAG retrieval options directly.',
      },
      {
        question: 'Where can I store vectors on a free tier?',
        answer:
          'Check our Free Databases Without Credit Card collection for free PostgreSQL (pgvector) and serverless database options compatible with embedding workflows.',
      },
    ],
    matchesOffer: (o) =>
      o.classification.category === 'ai-ml' &&
      o.classification.subcategory === 'Embeddings & Rerankers',
  },
];

export const SEO_COLLECTION_BY_SLUG = new Map<string, SeoCollectionDefinition>(
  SEO_COLLECTIONS.map((c) => [c.slug, c])
);

export function getSeoCollectionBySlug(slug: string): SeoCollectionDefinition | undefined {
  return SEO_COLLECTION_BY_SLUG.get(slug);
}

/**
 * Returns the most relevant curated SEO collections for a given offer,
 * creating strong semantic internal links from all 7,881 offer pages up to key hubs.
 */
export function getMatchingCollectionsForOffer(
  offer: Offer,
  maxItems = 4
): SeoCollectionDefinition[] {
  const matches: SeoCollectionDefinition[] = [];
  // Prefer specific collections before the broad `no-credit-card` hub so links are hyper-relevant
  for (const col of SEO_COLLECTIONS) {
    if (col.slug === 'no-credit-card') continue;
    if (col.matchesOffer(offer)) {
      matches.push(col);
      if (matches.length >= maxItems) return matches;
    }
  }
  const noCard = SEO_COLLECTION_BY_SLUG.get('no-credit-card');
  if (noCard && noCard.matchesOffer(offer) && matches.length < maxItems) {
    matches.push(noCard);
  }
  return matches;
}

/**
 * Returns curated SEO collections closely tied to a given category hub.
 */
export function getCollectionsForCategory(
  categorySlug: CategorySlug
): SeoCollectionDefinition[] {
  return SEO_COLLECTIONS.filter((c) => c.parentCategory === categorySlug);
}

/**
 * Builds the category hub intro (~120-180 words): the category's own
 * description plus generated counts, card split, top subcategories, and the
 * verification method. Rendered visibly on the hub and in the SSR snapshot;
 * counts must come from the same catalog data on both paths.
 */
export function buildCategoryIntro(
  category: Category,
  totalCount: number,
  noCardCount: number,
  topSubcategories: readonly string[],
  lastVerifiedAt: string | null
): string {
  const countFmt = totalCount.toLocaleString('en-US');
  const noCardFmt = noCardCount.toLocaleString('en-US');
  const lowerName = category.name.toLowerCase();
  const noCardPct =
    totalCount > 0 ? Math.round((noCardCount / totalCount) * 1000) / 10 : 0;
  const sentences: string[] = [
    category.description,
    `FreeStack lists ${countFmt} free ${lowerName} tools. Each page shows the pricing model, free limits, card rule, and official docs link.`,
    `${noCardFmt} of these ${countFmt} tools (${noCardPct}%) need no credit card. Others ask for a card or leave the rule unclear. Unknown rules stay labeled unknown. We never guess.`,
  ];
  if (topSubcategories.length > 0) {
    sentences.push(
      `Top areas include ${topSubcategories.join(', ')}. Use the filters on this page to pick the stack you need.`
    );
  }
  sentences.push(
    `We check each free plan against official HTTPS docs and save the review date${
      lastVerifiedAt ? ` (latest: ${lastVerifiedAt})` : ''
    }. Always-free plans stay separate from short trials. Any listing still under review is marked needs_review. Every entry links straight to the provider so you can confirm current limits before building.`
  );
  return sentences.join(' ');
}

/**
 * Builds targeted FAQ items for a category landing page (Page 1).
 */
export function buildCategoryFaqItems(
  category: Category,
  totalCount: number,
  noCardCount: number
): SeoFaqItem[] {
  const countFmt = totalCount.toLocaleString('en-US');
  const noCardFmt = noCardCount.toLocaleString('en-US');
  const lowerName = category.name.toLowerCase();

  return [
    {
      question: `How many free ${lowerName} resources are listed on FreeStack?`,
      answer: `FreeStack currently indexes ${countFmt} free ${lowerName} tools and resources, each structured with pricing models, payment card rules, and direct links to official provider documentation.`,
    },
    {
      question: `How many ${lowerName} options require no credit card?`,
      answer: `${noCardFmt} of the ${countFmt} listed ${lowerName} resources can be used without entering a credit or debit card. Use the payment card filter on this page to narrow to no-card options immediately.`,
    },
    {
      question: `How does FreeStack verify ${lowerName} free tiers?`,
      answer: `FreeStack audits free-tier limits, credit card rules, and eligibility against official HTTPS documentation pages, separates permanent free plans from time-limited trials, and displays verification status on every listing.`,
    },
  ];
}
