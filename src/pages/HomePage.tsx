import React, { useCallback, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import type { CategoryColorToken } from '../types/resource';
import {
  CATEGORIES,
  NO_CREDIT_CARD_OFFERS_COUNT,
  getCategoryCounts,
  getLearningOffers,
  getRecentlyVerifiedOffers,
} from '../lib/data/resources';
import { prefetchRouteWithData } from '../lib/router/routePrefetch';
import { HOME_FAQ_ITEMS } from '../lib/seo/faqs';
import {
  computeActiveSlideIndex,
  computeSlideScrollLeft,
} from '../lib/utils/carousel';
import { SEO_COLLECTIONS } from '../lib/seo/collections';
import { ALTERNATIVE_HUBS, COMPARISON_HUBS, STACK_BLUEPRINTS } from '../lib/seo/seoHubs';
import { trackFunnelEvent } from '../lib/analytics/funnel';
import { SearchBar } from '../components/search/SearchBar';
import { ResourceCard } from '../components/offers/ResourceCard';
import { LearningCard } from '../components/offers/LearningCard';
import { CategoryTile } from '../components/categories/CategoryTile';
import {
  CuratedStackSticker,
  getCategoryBgClass,
  HeroBoltSticker,
  HeroHeartSticker,
  SlabIllustration,
  SparkBurstDoodle,
  type CuratedStackSlug,
} from '../components/illustrations/TocaStickers';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

// Desktop 3-col psychological order (AI Models, MCP, APIs fixed at top; zero adjacent same-color tiles;
// no yellow on bottom row above the yellow Learning Highlights banner).
const HOME_POPULAR_CATEGORY_ORDER: string[] = [
  'ai-ml',
  'mcp',
  'apis-integrations',
  'design-creative',
  'security-networking',
  'cloud-hosting',
  'databases-backend',
  'learning',
  'developer-tools',
  'productivity-collaboration',
  'student-benefits',
];

// Separate CSS Grid visual ordering for mobile (2-col) vs desktop (3-col) so neither viewport
// ever places identical colors adjacent horizontally/vertically or places yellow at the bottom.
const HOME_CATEGORY_RESPONSIVE_ORDER_CLASS: Record<string, string> = {
  'ai-ml': 'order-1 lg:order-1',
  mcp: 'order-2 lg:order-2',
  'apis-integrations': 'order-3 lg:order-3',
  'design-creative': 'order-4 lg:order-7',
  'cloud-hosting': 'order-6 lg:order-6',
  'security-networking': 'order-5 lg:order-5',
  learning: 'order-7 lg:order-8',
  'databases-backend': 'order-8 lg:order-4',
  'developer-tools': 'order-9 lg:order-9',
  'student-benefits': 'order-11 lg:order-10 col-span-2 sm:col-span-1',
  'productivity-collaboration': 'order-10 lg:order-11',
};

const HOME_CURATED_STACKS: ReadonlyArray<{
  slug: CuratedStackSlug;
  label: string;
  subtitle: string;
  color: CategoryColorToken;
}> = [
  {
    slug: 'no-credit-card',
    label: 'No Credit Card Required',
    subtitle: `${NO_CREDIT_CARD_OFFERS_COUNT.toLocaleString('en-US')}+ tools · Zero billing card`,
    color: 'grass-green',
  },
  {
    slug: 'free-llm-apis',
    label: 'Free AI & LLM APIs',
    subtitle: '109 AI models · RPM & context limits',
    color: 'sky-blue',
  },
  {
    slug: 'official-mcp-servers',
    label: 'Official MCP Servers',
    subtitle: '456 official · Claude & Cursor',
    color: 'sunshine-yellow',
  },
  {
    slug: 'no-api-key-apis',
    label: 'No-API-Key Public APIs',
    subtitle: '1,150+ endpoints · Instant JSON',
    color: 'tangerine',
  },
  {
    slug: 'cors-enabled-apis',
    label: 'CORS-Enabled Web APIs',
    subtitle: '1,098+ web APIs · Direct browser fetch()',
    color: 'bubblegum-pink',
  },
  {
    slug: 'free-databases-no-card',
    label: 'Free Databases (No Card)',
    subtitle: '124+ Postgres, Redis & edge SQL · $0',
    color: 'grass-green',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const counts = getCategoryCounts();
  const popularCategories = useMemo(() => {
    const base = CATEGORIES.filter((c) => c.popular);
    return [...base].sort((a, b) => {
      const ia = HOME_POPULAR_CATEGORY_ORDER.indexOf(a.slug);
      const ib = HOME_POPULAR_CATEGORY_ORDER.indexOf(b.slug);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
  }, []);
  const learningHighlights = getLearningOffers().slice(0, 4);
  const recentlyVerified = getRecentlyVerifiedOffers(4);

  const learningRailRef = useRef<HTMLDivElement | null>(null);
  const [activeLearningSlide, setActiveLearningSlide] = useState(0);

  const recentRailRef = useRef<HTMLDivElement | null>(null);
  const [activeRecentSlide, setActiveRecentSlide] = useState(0);

  const handleLearningScroll = useCallback(() => {
    const rail = learningRailRef.current;
    if (!rail) return;
    const nextIndex = computeActiveSlideIndex({
      scrollLeft: rail.scrollLeft,
      scrollWidth: rail.scrollWidth,
      clientWidth: rail.clientWidth,
      slideCount: learningHighlights.length,
    });
    setActiveLearningSlide((prev) => (prev === nextIndex ? prev : nextIndex));
  }, [learningHighlights.length]);

  const scrollToLearningSlide = useCallback(
    (index: number) => {
      const rail = learningRailRef.current;
      if (!rail) return;
      const targetLeft = computeSlideScrollLeft({
        targetIndex: index,
        scrollWidth: rail.scrollWidth,
        clientWidth: rail.clientWidth,
        slideCount: learningHighlights.length,
      });
      rail.scrollTo({ left: targetLeft, behavior: 'smooth' });
      setActiveLearningSlide(index);
    },
    [learningHighlights.length]
  );

  const handleRecentScroll = useCallback(() => {
    const rail = recentRailRef.current;
    if (!rail) return;
    const nextIndex = computeActiveSlideIndex({
      scrollLeft: rail.scrollLeft,
      scrollWidth: rail.scrollWidth,
      clientWidth: rail.clientWidth,
      slideCount: recentlyVerified.length,
    });
    setActiveRecentSlide((prev) => (prev === nextIndex ? prev : nextIndex));
  }, [recentlyVerified.length]);

  const scrollToRecentSlide = useCallback(
    (index: number) => {
      const rail = recentRailRef.current;
      if (!rail) return;
      const targetLeft = computeSlideScrollLeft({
        targetIndex: index,
        scrollWidth: rail.scrollWidth,
        clientWidth: rail.clientWidth,
        slideCount: recentlyVerified.length,
      });
      rail.scrollTo({ left: targetLeft, behavior: 'smooth' });
      setActiveRecentSlide(index);
    },
    [recentlyVerified.length]
  );

  const handleSearch = (query: string) => {
    // Clearing the home search stays on the home page (no surprise navigation);
    // only a non-empty submit routes to the search results view.
    if (!query) {
      return;
    }
    trackFunnelEvent('search_submit');
    onNavigate(`/search?q=${encodeURIComponent(query)}`);
  };

  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="w-full bg-paper flex flex-col gap-4 sm:gap-10 lg:gap-12 pb-6 sm:pb-8">
      {/* 1 & 2. Spacious, Expressive Hero Section & Search Bar */}
      <section className="max-w-[1360px] w-full mx-auto px-3 sm:px-6 lg:px-8 pt-3 sm:pt-8 md:pt-10 pb-0 text-center flex flex-col items-center">
        <h1 className="font-[var(--font-wallop)] font-extrabold text-[26px] sm:text-[42px] md:text-[48px] lg:text-[60px] xl:text-[68px] leading-[1.1] sm:leading-[1.08] tracking-[-0.032em] text-midnight-mouth max-w-[1040px] flex flex-col items-center text-center">
          {/* One text instance for crawlers and screen readers; flex-wrap reflows
              the two word+sticker lockups onto separate lines on small screens. */}
          <span className="inline-flex flex-wrap items-center justify-center gap-x-1 gap-y-0.5 sm:gap-x-2">
            <span className="inline-flex items-center justify-center whitespace-nowrap">
              <span>Find more.</span>
              <HeroHeartSticker className="ml-1.5 sm:ml-0 sm:mx-2 md:mx-2.5 w-8 h-6.5 sm:w-14 sm:h-11 md:w-16 md:h-13 lg:w-22 lg:h-18 xl:w-[94px] xl:h-[74px] -mt-0.5 sm:-mt-1 shrink-0 pointer-events-none" />
            </span>
            {' '}
            <span className="inline-flex items-center justify-center whitespace-nowrap">
              <span>Spend less.</span>
              <HeroBoltSticker className="ml-1.5 sm:ml-2 md:ml-2.5 lg:ml-3 w-8 h-6.5 sm:w-12 sm:h-10 md:w-16 md:h-13 lg:w-21 lg:h-17 xl:w-[92px] xl:h-[74px] -mt-0.5 sm:-mt-1 shrink-0 pointer-events-none" />
            </span>
          </span>
          {' '}
          <span className="relative inline-block mt-0.5 sm:mt-2">
            <span>Build anything.</span>
            <SparkBurstDoodle className="absolute left-full top-0.5 sm:top-1.5 lg:top-2 ml-0.5 sm:ml-1 w-5 h-5 sm:w-9 sm:h-9 lg:w-11 lg:h-11 pointer-events-none" />
          </span>
        </h1>

        <p className="font-[var(--font-inter)] text-[15px] sm:text-[16.5px] leading-[1.42] sm:leading-[1.5] text-ink/85 max-w-xl mt-2 sm:mt-4 mb-4 sm:mb-6 lg:mb-7">
          Discover verified free AI models, MCP servers, APIs, frontend &amp; design tools, cloud credits, courses, and student packs with cited limits.
        </p>

        {/* Search Bar directly above Popular Categories */}
        <SearchBar onSubmitQuery={handleSearch} showSuggestions={false} />
      </section>

      {/* 3. Popular Categories directly under Search Bar */}
      <section className="max-w-[1360px] w-full mx-auto px-3 sm:px-6 lg:px-8 pt-0">
        <div className="text-center max-w-2xl mx-auto mb-3.5 sm:mb-8 lg:mb-9">
          <h2 className="font-[var(--font-wallop)] font-extrabold text-[19px] sm:text-[32px] lg:text-[38px] leading-[1.15] tracking-[-0.015em] text-midnight-mouth">
            Popular categories
          </h2>
          <p className="font-[var(--font-inter)] text-[12.5px] sm:text-[15.5px] leading-[1.4] sm:leading-[1.45] text-ink/80 mt-1 sm:mt-2.5">
            Browse verified free tools and limits by stack.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4">
          {popularCategories.map((cat, idx) => (
            <CategoryTile
              key={cat.slug}
              category={cat}
              count={counts[cat.slug] ?? 0}
              onNavigate={onNavigate}
              showWave={idx % 2 === 0}
              detailed
              className={HOME_CATEGORY_RESPONSIVE_ORDER_CLASS[cat.slug]}
            />
          ))}
        </div>

        <div className="mt-3.5 sm:mt-7 flex justify-center">
          <a
            href="/categories"
            onClick={(e) => go(e, '/categories')}
            onMouseEnter={() => prefetchRouteWithData('/categories')}
            onFocus={() => prefetchRouteWithData('/categories')}
            onPointerDown={() => prefetchRouteWithData('/categories')}
            className="bg-midnight-mouth text-daylight font-[var(--font-wallop)] font-semibold text-[13px] sm:text-[15px] rounded-full px-4 sm:px-5 py-2 sm:py-2.5 min-h-[36px] sm:min-h-[40px] inline-flex items-center gap-1.5 sm:gap-2 spring-pill"
          >
            <span>View all {CATEGORIES.length} categories</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 4. Learning Highlights (Mobile-Only Horizontal Touch Swipe Carousel; Desktop Grid Unchanged) */}
      <section className="max-w-[1360px] w-full mx-auto px-3 sm:px-6 lg:px-8 content-visibility-auto">
        <div className="bg-sunshine-yellow rounded-[16px] sm:rounded-[26px] p-3 sm:p-8 md:p-10 overflow-hidden sm:overflow-visible">
          <div className="text-center max-w-2xl mx-auto mb-3 sm:mb-8">
            <h2 className="font-[var(--font-wallop)] font-extrabold text-[19px] sm:text-[32px] lg:text-[38px] leading-[1.08] tracking-[-0.03em] text-midnight-mouth">
              Learning highlights
            </h2>
            <p className="font-[var(--font-inter)] text-[12px] sm:text-[15.5px] leading-[1.38] sm:leading-[1.45] text-ink/90 mt-1 sm:mt-2">
              Full university lectures, open-source web curriculums, technical e-books, roadmaps, and interview practice without paywalls.
            </p>
          </div>

          <div
            ref={learningRailRef}
            data-testid="learning-highlights-carousel"
            onScroll={handleLearningScroll}
            aria-label="Learning highlights"
            className="flex sm:grid sm:grid-cols-2 xl:grid-cols-4 gap-2.5 sm:gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-px-[11%] sm:scroll-px-0 -mx-3 px-[11%] sm:mx-0 sm:px-0 pb-1 sm:pb-0 no-scrollbar touch-manipulation overscroll-x-contain mb-1 sm:mb-7"
          >
            {learningHighlights.map((item, idx) => (
              <div
                key={item.identity.slug}
                data-testid={`learning-highlight-slide-${idx}`}
                className="w-full shrink-0 snap-center sm:w-auto sm:shrink"
              >
                <LearningCard
                  offer={item}
                  onNavigate={onNavigate}
                  surface="paper"
                  wiggleIcon={idx % 2 === 0}
                  priority={idx === 0}
                />
              </div>
            ))}
          </div>

          {/* Mobile-only compact dot & active pill indicator inside single >=28px touch target */}
          <div className="flex sm:hidden items-center justify-center mb-1.5">
            <button
              type="button"
              data-testid="learning-carousel-dots"
              aria-label={`Learning highlight ${activeLearningSlide + 1} of ${learningHighlights.length}. Tap to switch slide.`}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                if (e.clientX > 0 && rect.width > 0) {
                  const idx = Math.min(
                    learningHighlights.length - 1,
                    Math.max(
                      0,
                      Math.floor(((e.clientX - rect.left) / rect.width) * learningHighlights.length)
                    )
                  );
                  scrollToLearningSlide(idx);
                } else {
                  scrollToLearningSlide((activeLearningSlide + 1) % learningHighlights.length);
                }
              }}
              className="min-h-[44px] px-2.5 inline-flex items-center justify-center gap-1.5 rounded-full cursor-pointer"
            >
              {learningHighlights.map((item, idx) => {
                const active = idx === activeLearningSlide;
                return (
                  <span
                    key={item.identity.slug}
                    data-slide-index={idx}
                    data-active={active ? 'true' : 'false'}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      active ? 'w-5 bg-midnight-mouth' : 'w-1.5 bg-midnight-mouth/60'
                    }`}
                  />
                );
              })}
            </button>
          </div>

          <div className="flex justify-center">
            <a
              href="/learning"
              onClick={(e) => go(e, '/learning')}
              onMouseEnter={() => prefetchRouteWithData('/learning')}
              onFocus={() => prefetchRouteWithData('/learning')}
              onPointerDown={() => prefetchRouteWithData('/learning')}
              className="bg-midnight-mouth text-daylight font-[var(--font-wallop)] font-semibold text-[12.5px] sm:text-[15px] rounded-full px-4 sm:px-5 py-1.5 sm:py-2.5 min-h-[34px] sm:min-h-[40px] inline-flex items-center gap-1.5 sm:gap-2 spring-pill"
            >
              <span>Browse Learning Hub</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. Recently Verified Resources (Grey Daylight Frame Box matching Learning Highlights & About Unverified) */}
      <section className="max-w-[1360px] w-full mx-auto px-3 sm:px-6 lg:px-8 content-visibility-auto">
        <div className="bg-daylight rounded-[16px] sm:rounded-[26px] p-3 sm:p-8 md:p-10 overflow-hidden sm:overflow-visible">
          <div className="text-center max-w-2xl mx-auto mb-3 sm:mb-8">
            <h2 className="font-[var(--font-wallop)] font-extrabold text-[19px] sm:text-[32px] lg:text-[38px] leading-[1.08] tracking-[-0.03em] text-midnight-mouth">
              Recently verified
            </h2>
            <p className="font-[var(--font-inter)] text-[12px] sm:text-[15.5px] leading-[1.38] sm:leading-[1.45] text-ink/80 mt-1 sm:mt-2">
              Checked directly against provider pricing and official documentation.
            </p>
          </div>

          <div
            ref={recentRailRef}
            data-testid="recently-verified-carousel"
            onScroll={handleRecentScroll}
            aria-label="Recently verified resources"
            className="flex sm:grid sm:grid-cols-2 xl:grid-cols-4 gap-2.5 sm:gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-px-[11%] sm:scroll-px-0 -mx-3 px-[11%] sm:mx-0 sm:px-0 pb-1 sm:pb-0 no-scrollbar touch-manipulation overscroll-x-contain mb-1 sm:mb-0"
          >
            {recentlyVerified.map((offer, idx) => (
              <div
                key={offer.identity.slug}
                data-testid={`recently-verified-slide-${idx}`}
                className="w-full shrink-0 snap-center sm:w-auto sm:shrink"
              >
                <ResourceCard offer={offer} onNavigate={onNavigate} surface="paper" />
              </div>
            ))}
          </div>

          {/* Mobile-only compact dot & active pill indicator inside single >=28px touch target */}
          <div className="flex sm:hidden items-center justify-center mt-1">
            <button
              type="button"
              data-testid="recent-carousel-dots"
              aria-label={`Recently verified item ${activeRecentSlide + 1} of ${recentlyVerified.length}. Tap to switch slide.`}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                if (e.clientX > 0 && rect.width > 0) {
                  const idx = Math.min(
                    recentlyVerified.length - 1,
                    Math.max(
                      0,
                      Math.floor(((e.clientX - rect.left) / rect.width) * recentlyVerified.length)
                    )
                  );
                  scrollToRecentSlide(idx);
                } else {
                  scrollToRecentSlide((activeRecentSlide + 1) % recentlyVerified.length);
                }
              }}
              className="min-h-[44px] px-2.5 inline-flex items-center justify-center gap-1.5 rounded-full cursor-pointer"
            >
              {recentlyVerified.map((offer, idx) => {
                const active = idx === activeRecentSlide;
                return (
                  <span
                    key={offer.identity.slug}
                    data-slide-index={idx}
                    data-active={active ? 'true' : 'false'}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      active ? 'w-5 bg-midnight-mouth' : 'w-1.5 bg-midnight-mouth/60'
                    }`}
                  />
                );
              })}
            </button>
          </div>
        </div>
      </section>

      {/* 6. Curated Free Developer Stacks (Compact Expressive Sticker Tiles + Semantic SEO Links) */}
      <section className="max-w-[1360px] w-full mx-auto px-3 sm:px-6 lg:px-8 content-visibility-auto">
        <div className="text-center max-w-2xl mx-auto mb-3 sm:mb-5">
          <h2 className="font-[var(--font-wallop)] font-extrabold text-[19px] sm:text-[30px] lg:text-[34px] leading-[1.08] tracking-[-0.03em] text-midnight-mouth">
            Popular free developer stacks
          </h2>
          <p className="font-[var(--font-inter)] text-[12px] sm:text-[14.5px] leading-[1.38] sm:leading-[1.45] text-ink/80 mt-1 sm:mt-1.5">
            Curated guides filtered by no-card rules, no-API-key REST endpoints, CORS support, and official MCP servers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
          {HOME_CURATED_STACKS.map((stack) => {
            const href = `/collections/${stack.slug}`;
            const swatchClass = getCategoryBgClass(stack.color);
            return (
              <a
                key={stack.slug}
                href={href}
                onClick={(e) => go(e, href)}
                onMouseEnter={() => prefetchRouteWithData(href)}
                onFocus={() => prefetchRouteWithData(href)}
                onPointerDown={() => prefetchRouteWithData(href)}
                onTouchStart={() => prefetchRouteWithData(href)}
                className="bg-daylight rounded-[14px] sm:rounded-[18px] p-2.5 sm:p-3 flex items-center gap-2.5 sm:gap-3.5 spring-card group min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <div
                  className={`${swatchClass} w-10 h-10 sm:w-12 sm:h-12 rounded-[10px] sm:rounded-[13px] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-105`}
                >
                  <CuratedStackSticker
                    slug={stack.slug}
                    className="w-6.5 h-6.5 sm:w-8 sm:h-8"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-[var(--font-wallop)] font-extrabold text-[13.5px] sm:text-[15.5px] leading-[1.2] tracking-[-0.02em] text-midnight-mouth truncate group-hover:underline underline-offset-4">
                    {stack.label}
                  </h3>
                  <p className="font-[var(--font-inter)] text-[11.5px] sm:text-[12.5px] leading-[1.35] text-ink/75 truncate mt-0.5 tabular-nums">
                    {stack.subtitle}
                  </p>
                </div>

                <span className="w-6.5 h-6.5 sm:w-7.5 sm:h-7.5 rounded-full bg-midnight-mouth text-daylight inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110">
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </div>

        <div className="mt-3 sm:mt-5 flex justify-center">
          <a
            href="/collections"
            onClick={(e) => go(e, '/collections')}
            onMouseEnter={() => prefetchRouteWithData('/collections')}
            onFocus={() => prefetchRouteWithData('/collections')}
            onPointerDown={() => prefetchRouteWithData('/collections')}
            className="bg-midnight-mouth text-daylight font-[var(--font-wallop)] font-semibold text-[12.5px] sm:text-[14.5px] rounded-full px-4 sm:px-5 py-1.5 sm:py-2 min-h-[34px] sm:min-h-[38px] inline-flex items-center gap-1.5 sm:gap-2 spring-pill"
          >
            <span>View all {SEO_COLLECTIONS.length} curated guides</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 7. High-Intent Decision Hubs (Alternatives, Comparisons, $0 Stacks & 2026 Report) */}
      <section
        aria-label="Free alternatives, comparisons, and starter stacks"
        className="max-w-[1360px] w-full mx-auto px-3 sm:px-6 lg:px-8 content-visibility-auto"
      >
        <div className="bg-paper rounded-[16px] sm:rounded-[26px] border border-midnight-mouth/10 p-3.5 sm:p-7 md:p-8 flex flex-col gap-3.5 sm:gap-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 sm:gap-4">
            <div>
              <h2 className="font-[var(--font-wallop)] font-extrabold text-[19px] sm:text-[28px] lg:text-[32px] leading-[1.1] tracking-[-0.03em] text-midnight-mouth">
                Compare &amp; replace paid tools
              </h2>
              <p className="font-[var(--font-inter)] text-[12.5px] sm:text-[14.5px] leading-[1.42] text-ink/80 mt-1">
                Direct alternatives, side-by-side free-tier checks, and complete $0 blueprints verified against official docs.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3.5">
            {[
              {
                href: '/alternatives',
                count: `${ALTERNATIVE_HUBS.length} hubs`,
                title: 'Free Alternatives',
                description: 'Open-source & $0 replacements for Claude Code, Cursor, Heroku, and Firebase.',
                cta: 'Browse alternatives',
                logos: [
                  { src: '/logos/model-claude.svg', alt: 'Claude Code' },
                  { src: '/logos/brand-cursor.svg', alt: 'Cursor' },
                  { src: '/logos/brand-heroku.svg', alt: 'Heroku' },
                ],
                compactOnMobile: false,
              },
              {
                href: '/compare',
                count: `${COMPARISON_HUBS.length} guides`,
                title: 'Head-to-Head Comparisons',
                description: 'Side-by-side free limits, sleep rules, and credit card requirements.',
                cta: 'Compare free tiers',
                logos: [
                  { src: '/logos/supabase.svg', alt: 'Supabase' },
                  { src: '/logos/neon.svg', alt: 'Neon' },
                  { src: '/logos/cloudflare.svg', alt: 'Cloudflare' },
                ],
                compactOnMobile: false,
              },
              {
                href: '/stacks',
                count: `${STACK_BLUEPRINTS.length} blueprints`,
                title: '$0 Starter Stacks',
                description: 'Zero-cost combinations for SaaS MVPs, AI agents, and student apps.',
                cta: 'Explore stacks',
                logos: [
                  { src: '/logos/cloudflare.svg', alt: 'Cloudflare' },
                  { src: '/logos/resend.svg', alt: 'Resend' },
                  { src: '/logos/github.svg', alt: 'GitHub' },
                ],
                compactOnMobile: false,
              },
              {
                href: '/reports/free-tier-state-2026',
                count: '2026 report',
                title: 'Free Tier State Report',
                description: 'Live stats on no-card availability, MCP growth, and AI quotas.',
                cta: 'Read report',
                logos: [] as Array<{ src: string; alt: string }>,
                compactOnMobile: true,
              },
            ].map((hub) =>
              hub.compactOnMobile ? (
                <a
                  key={hub.href}
                  href={hub.href}
                  onClick={(e) => {
                    trackFunnelEvent('hub_click');
                    go(e, hub.href);
                  }}
                  onMouseEnter={() => prefetchRouteWithData(hub.href)}
                  onFocus={() => prefetchRouteWithData(hub.href)}
                  onPointerDown={() => prefetchRouteWithData(hub.href)}
                  className="group bg-daylight rounded-[12px] sm:rounded-[18px] border border-transparent hover:border-midnight-mouth/25 px-3 py-2.5 sm:p-4.5 flex flex-row lg:flex-col items-center lg:items-stretch justify-between gap-2.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <div className="flex flex-row lg:flex-col items-center lg:items-start gap-2.5 lg:gap-1.5 min-w-0 w-full lg:w-auto">
                    <div className="flex items-center lg:justify-between lg:w-full gap-2 shrink-0">
                      <span className="hidden lg:block font-[var(--font-mono)] text-[11.5px] font-semibold uppercase tracking-[0.04em] text-midnight-mouth/70 tabular-nums">
                        {hub.count}
                      </span>
                      <img
                        src="/badges/state-report-logo.svg?v=5"
                        alt="FreeStack State of Free Tiers report badge"
                        width={32}
                        height={32}
                        loading="lazy"
                        decoding="async"
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-[8px] shrink-0"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-[var(--font-wallop)] font-extrabold text-[13.5px] sm:text-[17px] leading-[1.2] tracking-[-0.02em] text-midnight-mouth group-hover:underline underline-offset-4 truncate">
                        {hub.title}
                      </h3>
                      <p className="hidden sm:block font-[var(--font-inter)] text-[12px] sm:text-[13px] leading-[1.45] text-ink/80 mt-0.5">
                        {hub.description}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 font-[var(--font-wallop)] font-bold text-[11.5px] sm:text-[13px] text-midnight-mouth shrink-0">
                    <span className="sm:hidden">{hub.count}</span>
                    <span className="hidden sm:inline">{hub.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </a>
              ) : (
                <a
                  key={hub.href}
                  href={hub.href}
                  onClick={(e) => {
                    trackFunnelEvent('hub_click');
                    go(e, hub.href);
                  }}
                  onMouseEnter={() => prefetchRouteWithData(hub.href)}
                  onFocus={() => prefetchRouteWithData(hub.href)}
                  onPointerDown={() => prefetchRouteWithData(hub.href)}
                  className="group bg-daylight rounded-[14px] sm:rounded-[18px] border border-transparent hover:border-midnight-mouth/25 p-3.5 sm:p-4.5 flex flex-col justify-between gap-2.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-[var(--font-mono)] text-[10.5px] sm:text-[11.5px] font-semibold uppercase tracking-[0.04em] text-midnight-mouth/70 tabular-nums">
                        {hub.count}
                      </span>
                      <div className="flex items-center -space-x-1.5" aria-hidden="true">
                        {hub.logos.map((logo) => (
                          <span
                            key={logo.src}
                            className="inline-flex items-center justify-center w-6 h-6 p-1 rounded-full bg-paper border border-midnight-mouth/12"
                          >
                            <img
                              src={logo.src}
                              alt={`${hub.title} logo`}
                              width={16}
                              height={16}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-contain"
                            />
                          </span>
                        ))}
                      </div>
                    </div>
                    <h3 className="font-[var(--font-wallop)] font-extrabold text-[15px] sm:text-[17px] leading-[1.2] tracking-[-0.02em] text-midnight-mouth group-hover:underline underline-offset-4">
                      {hub.title}
                    </h3>
                    <p className="font-[var(--font-inter)] text-[12px] sm:text-[13px] leading-[1.42] text-ink/80">
                      {hub.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-[var(--font-wallop)] font-bold text-[12px] sm:text-[13px] text-midnight-mouth pt-0.5">
                    <span>{hub.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </a>
              )
            )}
          </div>
        </div>
      </section>

      {/* 9. Visible Frequently Asked Questions (mirrors homepage FAQPage JSON-LD 1:1) */}
      <section
        aria-label="Frequently asked questions"
        className="max-w-[1360px] w-full mx-auto px-3 sm:px-6 lg:px-8 content-visibility-auto"
      >
        <div className="bg-daylight rounded-[16px] sm:rounded-[26px] p-3 sm:p-7 md:p-9 flex flex-col gap-2.5 sm:gap-5">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-[var(--font-wallop)] font-extrabold text-[18px] sm:text-[28px] lg:text-[32px] leading-[1.08] tracking-[-0.03em] text-midnight-mouth">
              Frequently asked questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-2 sm:gap-3">
            {[
              HOME_FAQ_ITEMS.slice(0, Math.ceil(HOME_FAQ_ITEMS.length / 2)).map((faq, i) => ({
                faq,
                faqIndex: i,
              })),
              HOME_FAQ_ITEMS.slice(Math.ceil(HOME_FAQ_ITEMS.length / 2)).map((faq, i) => ({
                faq,
                faqIndex: Math.ceil(HOME_FAQ_ITEMS.length / 2) + i,
              })),
            ].map((column, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-2 sm:gap-3">
                {column.map(({ faq, faqIndex }) => (
                  <details
                    key={faq.question}
                    className="group bg-paper rounded-[11px] sm:rounded-[16px] border border-midnight-mouth/8 overflow-hidden"
                  >
                    <summary className="list-none cursor-pointer px-3 py-2.5 sm:px-4.5 sm:py-3.5 flex items-center justify-between gap-2.5 font-[var(--font-wallop)] font-bold text-[12.5px] sm:text-[14.5px] leading-[1.28] text-midnight-mouth hover:bg-midnight-mouth/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-blue/70 rounded-[11px] sm:rounded-[16px]">
                      <h3 id={`faq-${faqIndex + 1}`} className="font-[var(--font-wallop)] font-bold">{faq.question}</h3>
                      <ChevronDown
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-midnight-mouth/65 transition-transform duration-150 group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="px-3 pb-2.5 sm:px-4.5 sm:pb-3.5 pt-1 font-[var(--font-inter)] text-[12px] sm:text-[13px] leading-[1.5] text-ink/85">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Closing Call to Action */}
      <section className="max-w-[1360px] w-full mx-auto px-3 sm:px-6 lg:px-8 content-visibility-auto">
        <div className="bg-sky-blue rounded-[16px] sm:rounded-[26px] p-3.5 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-8 items-center">
          <div className="hidden lg:block lg:col-span-5">
            <SlabIllustration variant="verify" />
          </div>
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-2 sm:gap-4">
            <h2 className="font-[var(--font-wallop)] font-extrabold text-[18.5px] sm:text-[34px] lg:text-[42px] leading-[1.08] sm:leading-[1.06] tracking-[-0.03em] text-midnight-mouth">
              Ready to build your stack for $0?
            </h2>
            <p className="font-[var(--font-inter)] text-[12.5px] sm:text-[15.5px] leading-[1.4] sm:leading-[1.5] text-ink max-w-xl">
              Every listing explains real quotas, payment card rules, and eligibility without hidden trials or login walls.
            </p>
            <div className="w-full sm:w-auto flex flex-row flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 pt-0.5 sm:pt-1">
              <a
                href="/explore"
                onClick={(e) => go(e, '/explore')}
                onMouseEnter={() => prefetchRouteWithData('/explore')}
                onFocus={() => prefetchRouteWithData('/explore')}
                onPointerDown={() => prefetchRouteWithData('/explore')}
                className="bg-midnight-mouth text-daylight font-[var(--font-wallop)] font-semibold text-[12.5px] sm:text-[15px] rounded-full px-4 sm:px-5 py-1.5 sm:py-2.5 min-h-[34px] sm:min-h-[40px] inline-flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap spring-pill"
              >
                <span>Start exploring</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
