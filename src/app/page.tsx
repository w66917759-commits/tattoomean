import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DecisionComparisonPanel } from "@/components/decision-comparison";
import { GuideCard } from "@/components/ui-blocks";
import {
  getDecisionProfile,
  getGuideBySlug,
  getGuideImagePath,
  getGuidePath,
  getHubSearchQueries,
  getHubHeroImagePath,
  guides,
  hubs,
  popularGuides,
  toDecisionGuideSummary,
  type HubKey,
} from "@/data/guides";
import { absoluteUrl, siteConfig } from "@/lib/site";

const homeTitle =
  "Tattoo Ideas, Meanings, Pain Chart & Placement Guide";
const homeDescription =
  "Compare tattoo ideas, meanings, pain levels, placements, styles, and aging risk before choosing a design.";
const homeImage = absoluteUrl(getHubHeroImagePath("meanings"));
const homeKeywords = [
  "tattoo ideas",
  "tattoo meanings",
  "tattoo pain chart",
  "tattoo placement guide",
  "tattoo styles",
  "tattoos that age well",
];
const homeSearchQueries = [
  "What tattoo should I get?",
  ...getHubSearchQueries("meanings"),
  ...getHubSearchQueries("pain"),
  ...getHubSearchQueries("placement"),
].slice(0, 8);

export const metadata: Metadata = {
  title: {
    absolute: homeTitle,
  },
  description: homeDescription,
  keywords: homeKeywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: absoluteUrl("/"),
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: homeImage,
        width: 1448,
        height: 1086,
        alt: "Tattoo Decision Guide visual planner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: [homeImage],
  },
};

const hubTiles: { key: HubKey; kicker: string }[] = [
  { key: "meanings", kicker: "Symbolism" },
  { key: "pain", kicker: "Pain map" },
  { key: "placement", kicker: "Placement" },
  { key: "styles", kicker: "Styles" },
  { key: "durability", kicker: "Aging" },
];

const marqueeWords = [
  "Medusa",
  "Fine line",
  "Rib pain",
  "Blackwork",
  "Forearm",
  "Snake",
  "Minimalist",
  "Spine",
  "Realism",
  "Dagger",
  "Geometric",
  "Lotus",
];

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  const starterGuide = getGuideBySlug("forearm-tattoos") ?? popularGuides[0];
  const starterProfile = getDecisionProfile(starterGuide);
  const comparisonGuides = guides
    .filter((guide) => guide.slug !== starterGuide.slug)
    .map(toDecisionGuideSummary);
  const floatScores = starterProfile.scoreBreakdown.slice(0, 3);

  return (
    <main>
      {/* ============================================================ HERO */}
      <section className="home-hero relative overflow-hidden">
        <div className="home-hero-mobile-media" aria-hidden="true">
          <Image
            src={getHubHeroImagePath("meanings")}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            style={{ filter: "saturate(0.85) contrast(1.05)" }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,17,13,0.62)_0%,rgba(20,17,13,0.52)_42%,rgba(20,17,13,0.95)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,17,13,0.86)_0%,rgba(20,17,13,0.35)_72%,rgba(20,17,13,0.2)_100%)]" />
        </div>
        <div className="home-hero-grid shell grid items-center gap-12 pb-14 pt-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16 lg:pb-24 lg:pt-20">
          <div>
            <p className="eyebrow reveal reveal-1">Tattoo Decision Guide</p>
            <h1 className="display-hero reveal reveal-1 mt-6 text-bone">
              Tattoo ideas,{" "}
              <br />
              meanings &amp; pain{" "}
              <br />
              before you <span className="ember-text">commit</span>.
            </h1>
            <p className="lead reveal reveal-2 mt-7 max-w-xl">
              Compare real visual references, symbolism, pain level, placement,
              style, and long-term readability before you choose the design.
            </p>

            <div className="home-hero-actions reveal reveal-3 mt-8 flex flex-wrap gap-3">
              <Link href={hubs.meanings.path} className="btn btn-ember">
                Explore meanings <ArrowIcon />
              </Link>
              <Link href={hubs.pain.path} className="btn btn-ghost">
                View pain chart
              </Link>
            </div>

            <div className="home-quick-verdict reveal reveal-2 mt-7 flex max-w-xl items-start gap-3 rounded-[var(--radius-sm)] border border-[var(--line)] bg-[rgba(244,237,225,0.03)] p-4">
              <span className="marquee-dot mt-1.5" aria-hidden="true" />
              <p className="text-sm font-semibold leading-6 text-muted">
                <span className="text-bone">Quick verdict:</span> start with
                meaning, then compare pain, visibility, durability, and
                first-timer fit.
              </p>
            </div>

            <dl className="home-stats reveal reveal-4 mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-[var(--line)] pt-7">
              <Stat value={`${guides.length}`} label="Decision pages" />
              <Stat value={`${hubTiles.length}`} label="Signals to weigh" />
              <Stat value="0" label="Galleries to scroll" />
            </dl>
          </div>

          {/* image panel + floating verdict card */}
          <div className="home-hero-art reveal reveal-3 relative">
            <span
              aria-hidden="true"
              className="absolute -left-3 top-6 z-10 hidden rotate-180 font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.3em] text-faint [writing-mode:vertical-rl] lg:block"
            >
              Tattoo Decision Guide — Plan first, ink once
            </span>
            <div className="framed aspect-[4/5] sm:aspect-[5/5] lg:aspect-[4/5]">
              <Image
                src={getHubHeroImagePath("meanings")}
                alt="Fine line tattoo flash arranged along a forearm"
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
                style={{ filter: "saturate(0.95) contrast(1.03)" }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(13,10,7,0.7)] via-transparent to-[rgba(13,10,7,0.25)]" />
            </div>

            <div className="card-glass hero-score-card p-5">
              <p className="eyebrow is-jade">Starter read · {starterGuide.title}</p>
              <div className="mt-4 space-y-3.5">
                {floatScores.map((score) => (
                  <div key={score.label}>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-bold text-bone">
                        {score.label}
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-ember-2">
                        {score.value}
                      </span>
                    </div>
                    <div className="meter mt-1.5">
                      <span style={{ width: `${score.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= MARQUEE */}
      <div className="marquee mt-6">
        <div className="marquee-track" aria-hidden="true">
          {[...marqueeWords, ...marqueeWords].map((word, index) => (
            <span key={`${word}-${index}`} className="inline-flex items-center gap-2.5">
              <span className="marquee-item">{word}</span>
              <span className="marquee-dot" />
            </span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow is-jade">Popular searches</p>
            <h2 className="mt-4">Tattoo questions answered here</h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-muted">
            Start from the search question, then compare the practical fit
            before choosing a final reference.
          </p>
        </div>
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {homeSearchQueries.map((query) => (
            <li
              key={query}
              className="rounded-[var(--radius-sm)] border border-[var(--line)] bg-[rgba(244,237,225,0.025)] px-4 py-3 text-sm font-bold leading-6 text-bone"
            >
              {query}
            </li>
          ))}
        </ul>
      </section>

      {/* ====================================================== HUB BENTO */}
      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">Start here</p>
            <h2 className="mt-4">Choose the decision you need to make</h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-muted">
            Five lenses on the same question — pick where your doubt lives and
            compare from there.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-12">
          {hubTiles.map((tile, index) => (
            <HubTile key={tile.key} hubKey={tile.key} kicker={tile.kicker} index={index} />
          ))}
        </div>
      </section>

      {/* ================================================== INTERACTIVE */}
      <DecisionComparisonPanel
        current={toDecisionGuideSummary(starterGuide)}
        alternatives={comparisonGuides}
      />

      {/* ==================================================== POPULAR */}
      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow is-jade">Most searched</p>
            <h2 className="mt-4">Fast answers people keep asking for</h2>
          </div>
          <Link href={hubs.meanings.path} className="link-arrow">
            All guides <ArrowIcon />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popularGuides.slice(0, 3).map((guide, index) => (
            <GuideCard
              key={guide.slug}
              title={guide.title}
              summary={guide.summary}
              href={getGuidePath(guide)}
              eyebrow={guide.category}
              image={getGuideImagePath(guide)}
              index={index}
            />
          ))}
        </div>
      </section>
      <HomeStructuredData />
    </main>
  );
}

function HomeStructuredData() {
  const json = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: homeDescription,
        inLanguage: "en",
        publisher: {
          "@id": `${siteConfig.url}#organization`,
        },
        about: homeKeywords.map((keyword) => ({
          "@type": "Thing",
          name: keyword,
        })),
      },
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}#webpage`,
        url: siteConfig.url,
        name: homeTitle,
        description: homeDescription,
        inLanguage: "en",
        isPartOf: {
          "@id": `${siteConfig.url}#website`,
        },
        about: homeSearchQueries.map((query) => ({
          "@type": "Thing",
          name: query,
        })),
        mainEntity: {
          "@id": `${siteConfig.url}#decision-guides`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}#decision-guides`,
        name: "Tattoo decision guide sections",
        itemListElement: hubTiles.map((tile, index) => {
          const hub = hubs[tile.key];

          return {
            "@type": "ListItem",
            position: index + 1,
            name: hub.title,
            url: absoluteUrl(hub.path),
          };
        }),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(json).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dd className="font-[family-name:var(--font-display)] text-3xl font-extrabold leading-none text-bone">
        {value}
      </dd>
      <dt className="mt-2 font-[family-name:var(--font-mono)] text-[0.62rem] uppercase leading-4 tracking-[0.14em] text-faint">
        {label}
      </dt>
    </div>
  );
}

function HubTile({
  hubKey,
  kicker,
  index,
}: {
  hubKey: HubKey;
  kicker: string;
  index: number;
}) {
  const hub = hubs[hubKey];
  // Bento: first two tiles are wide/tall, remaining three are a 3-up row.
  const isFeature = index < 2;
  const span = isFeature ? "md:col-span-6" : "md:col-span-4";
  const height = isFeature
    ? "h-[270px] md:h-[440px]"
    : "h-[220px] md:h-[320px]";

  return (
    <Link href={hub.path} className={`tile group ${span} ${height}`}>
      <div className="tile-media">
        <Image
          src={getHubHeroImagePath(hubKey)}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 700px"
          className="object-cover"
        />
      </div>
      <span className="tile-corner" aria-hidden="true">
        <ArrowIcon />
      </span>
      <div className="tile-body justify-between p-6 md:p-7">
        <span className="font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.18em] text-ember-2">
          {String(index + 1).padStart(2, "0")} / {kicker}
        </span>
        <div>
          <h3
            className={`tile-title ${isFeature ? "text-3xl md:text-4xl" : "text-2xl"}`}
          >
            {hub.title.replace(" Guide", "")}
          </h3>
          {isFeature ? (
            <p className="mt-2.5 max-w-sm text-sm leading-6 text-muted">
              {hub.subtitle}
            </p>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
