import type { Metadata } from "next";
import Image from "next/image";
import {
  getDecisionProfile,
  getGuideKeywords,
  getGuideImagePath,
  getGuidePath,
  getGuideSearchQueries,
  getGuidesByHub,
  getHubKeywords,
  getHubHeroImagePath,
  getHubSearchQueries,
  getRelatedGuides,
  guides as allGuides,
  hubs,
  toDecisionGuideSummary,
  type Guide,
  type Hub,
  type HubKey,
  type RelatedLink,
} from "@/data/guides";
import { getGuideDeepContent, getHubDeepContent } from "@/data/guide-deep-content";
import {
  DeepGuidePanel,
  EditorialTrustPanel,
  HubDeepPanel,
} from "@/components/editorial-trust";
import { editorialStandards } from "@/lib/editorial";
import { absoluteUrl, canonicalPath, siteConfig } from "@/lib/site";
import { DecisionComparisonPanel } from "./decision-comparison";
import {
  Breadcrumbs,
  ComparisonTable,
  DecisionFactsTable,
  DecisionScoreGrid,
  EditorialImage,
  FAQSection,
  GuideCard,
  QuickAnswerCard,
  RelatedGuides,
  TagChips,
} from "./ui-blocks";

export function hubMetadata(hubKey: HubKey): Metadata {
  const hub = hubs[hubKey];
  const image = absoluteUrl(getHubHeroImagePath(hubKey));

  return {
    title: {
      absolute: hub.metaTitle,
    },
    description: hub.metaDescription,
    keywords: getHubKeywords(hubKey),
    alternates: {
      canonical: canonicalPath(hub.path),
    },
    openGraph: {
      title: hub.metaTitle,
      description: hub.metaDescription,
      url: absoluteUrl(hub.path),
      siteName: siteConfig.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: image,
          width: 1448,
          height: 1086,
          alt: `${hub.title} visual guide`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: hub.metaTitle,
      description: hub.metaDescription,
      images: [image],
    },
  };
}

export function guideMetadata(guide: Guide): Metadata {
  const path = getGuidePath(guide);
  const image = absoluteUrl(getGuideImagePath(guide));

  return {
    title: {
      absolute: guide.metaTitle,
    },
    description: guide.metaDescription,
    keywords: getGuideKeywords(guide),
    alternates: {
      canonical: canonicalPath(path),
    },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: absoluteUrl(path),
      siteName: siteConfig.name,
      locale: "en_US",
      type: "article",
      publishedTime: siteConfig.lastModified,
      modifiedTime: siteConfig.lastModified,
      section: hubs[guide.hubKey].title,
      tags: getGuideKeywords(guide),
      images: [
        {
          url: image,
          width: 1448,
          height: 1086,
          alt: guide.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.metaTitle,
      description: guide.metaDescription,
      images: [image],
    },
  };
}

export function HubPage({ hubKey }: { hubKey: HubKey }) {
  const hub = hubs[hubKey];
  const guides = getGuidesByHub(hubKey);
  const guideSummaries = guides.map(toDecisionGuideSummary);
  const allGuideSummaries = allGuides.map(toDecisionGuideSummary);
  const searchQueries = getHubSearchQueries(hubKey);

  return (
    <main>
      {/* Full-bleed cinematic hero */}
      <section className="relative isolate overflow-hidden border-b border-[var(--line)]">
        <div className="absolute inset-0 -z-10">
          <Image
            src={getHubHeroImagePath(hubKey)}
            alt={`${hub.title} tattoo guide visual`}
            fill
            preload
            sizes="100vw"
            className="object-cover"
            style={{ filter: "saturate(0.85) contrast(1.02)" }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,17,13,0.35)_0%,rgba(20,17,13,0.3)_38%,rgba(20,17,13,0.92)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,17,13,0.82)_0%,rgba(20,17,13,0.2)_55%,transparent_75%)]" />
        </div>
        <div className="shell flex min-h-[58vh] flex-col justify-end pb-12 pt-32 md:min-h-[64vh] md:pb-16">
          <div className="reveal reveal-1">
            <Breadcrumbs
              items={[{ label: "Home", href: "/" }, { label: hub.title }]}
            />
          </div>
          <h1 className="h1 reveal reveal-1 mt-6 max-w-4xl text-bone">{hub.h1}</h1>
          <p className="lead reveal reveal-2 mt-5 max-w-2xl">{hub.subtitle}</p>
          <div className="reveal reveal-3 mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-ember-2">
              {guides.length} decision pages
            </span>
            <TagChips tags={hub.chips} />
          </div>
        </div>
      </section>

      <div className="section">
        <p className="max-w-3xl text-lg leading-8 text-muted">{hub.intro}</p>
        {getHubDeepContent(hub.key) ? (
          <div className="mt-8">
            <HubDeepPanel content={getHubDeepContent(hub.key)!} />
          </div>
        ) : null}
        <SearchIntentPanel
          className="mt-8"
          title="Questions this page answers"
          queries={searchQueries}
        />
      </div>

      {guideSummaries[0] ? (
        <DecisionComparisonPanel
          current={guideSummaries[0]}
          alternatives={allGuideSummaries}
        />
      ) : null}

      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">{hub.title.replace(" Guide", "")}</p>
            <h2 className="mt-4">{hub.cardTitle}</h2>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide, index) => (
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

      {hub.table ? (
        <section className="section">
          <div className="section-head">
            <div>
              <p className="eyebrow is-jade">Compare</p>
              <h2 className="mt-4">{hub.title.replace(" Guide", "")} at a glance</h2>
            </div>
          </div>
          <ComparisonTable table={hub.table} />
        </section>
      ) : null}
      <section className="section">
        <EditorialTrustPanel context={hub.key === "pain" ? "hub" : "guide"} />
      </section>
      <HubStructuredData hub={hub} guides={guides} />
    </main>
  );
}

export function GuideDetailPage({ guide }: { guide: Guide }) {
  const hub = hubs[guide.hubKey];
  const related = getRelatedGuides(guide);
  const profile = getDecisionProfile(guide);
  const allGuideSummaries = allGuides.map(toDecisionGuideSummary);
  const primarySections = guide.sections.slice(0, 3);
  const extraSections = guide.sections.slice(3);
  const searchQueries = getGuideSearchQueries(guide);

  return (
    <main>
      <section className="detail-hero relative overflow-hidden border-b border-[var(--line)]">
        <div className="detail-hero-shell shell pb-12 pt-28 md:pb-16 md:pt-32">
          <div className="reveal reveal-1">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: hub.title, href: hub.path },
                { label: guide.title },
              ]}
            />
          </div>
          <div className="detail-hero-grid mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_0.78fr] lg:items-start">
            <div className="detail-hero-copy">
              <div className="reveal reveal-1">
                <TagChips tags={[guide.category, ...guide.tags].slice(0, 4)} />
              </div>
              <h1 className="h1 reveal reveal-1 mt-6 max-w-4xl text-bone">
                {guide.title}
              </h1>
              <p className="lead reveal reveal-2 mt-5 max-w-2xl">
                {guide.subtitle}
              </p>
              <p className="quick-verdict-pill reveal reveal-2 mt-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--line-strong)] bg-[rgba(244,237,225,0.03)] px-4 py-2.5 text-sm font-semibold text-muted">
                <span className="marquee-dot" aria-hidden="true" />
                <span className="quick-verdict-copy">
                  <span className="quick-verdict-label">Quick verdict</span>
                  <span>
                    {profile.firstTimer} first-timer fit · {profile.durability}{" "}
                    durability
                  </span>
                </span>
              </p>
            </div>
            <div className="detail-hero-media reveal reveal-3">
              <EditorialImage
                src={getGuideImagePath(guide)}
                alt={guide.imageAlt}
                label={`Editorial reference · ${guide.category} · Not client work`}
                aspect="aspect-[4/3] lg:aspect-[4/5]"
                preload
              />
            </div>
            <div className="detail-hero-decision reveal reveal-3 grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
              <QuickAnswerCard
                label={guide.quickLabel ?? "Quick Answer"}
                answer={guide.quickAnswer}
              />
              <DecisionScoreGrid profile={profile} />
            </div>
          </div>
        </div>
      </section>

      <DecisionComparisonPanel
        current={toDecisionGuideSummary(guide)}
        alternatives={allGuideSummaries}
      />

      <section className="section">
        <article className="space-y-6">
          <details className="card group p-6" open>
            <summary className="cursor-pointer list-none">
              <span className="eyebrow is-jade">Decision data</span>
              <span className="mt-3 block font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-bone">
                The full read on {guide.title.toLowerCase()}
              </span>
            </summary>
            <div className="mt-6">
              <DecisionFactsTable profile={profile} />
            </div>
          </details>

          <ProsConsSection guide={guide} />
          {getGuideDeepContent(guide.slug) ? (
            <DeepGuidePanel content={getGuideDeepContent(guide.slug)!} />
          ) : null}
          <EditorialTrustPanel />
          <SearchIntentPanel
            title="Search questions covered"
            queries={searchQueries}
          />

          <section>
            <div className="section-head">
              <div>
                <p className="eyebrow">Before you choose</p>
                <h2 className="mt-4">What to know first</h2>
              </div>
            </div>
            <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--line)]">
              {primarySections.map((section, index) => (
                <GuideSectionBlock
                  key={section.heading}
                  section={section}
                  first={index === 0}
                />
              ))}
            </div>
            {extraSections.length ? (
              <details className="card mt-4 p-6">
                <summary className="cursor-pointer list-none text-sm font-bold text-ember-2">
                  Show more detail
                </summary>
                <div className="mt-2">
                  {extraSections.map((section) => (
                    <GuideSectionBlock key={section.heading} section={section} />
                  ))}
                </div>
              </details>
            ) : null}
          </section>
        </article>
      </section>

      <FAQSection faqs={guide.faqs} />
      <RelatedGuides links={related} />
      <GuideStructuredData guide={guide} hub={hub} related={related} />
    </main>
  );
}

function GuideSectionBlock({
  section,
  first = false,
}: {
  section: Guide["sections"][number];
  first?: boolean;
}) {
  return (
    <section
      className={`bg-[var(--surface)] px-5 py-7 md:px-7 md:py-8 ${
        first ? "" : "border-t border-[var(--line)]"
      }`}
    >
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold leading-tight tracking-tight text-bone">
        {section.heading}
      </h2>
      {section.body?.map((paragraph) => (
        <p key={paragraph} className="mt-4 max-w-3xl text-base leading-7 text-muted">
          {paragraph}
        </p>
      ))}
      {section.bullets?.length ? (
        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {section.bullets.map((bullet) => (
            <li
              key={bullet}
              className="border-l-2 border-[var(--ember-deep)] py-1 pl-3.5 text-sm font-semibold leading-6 text-muted"
            >
              {bullet}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function ProsConsSection({ guide }: { guide: Guide }) {
  const { pros, cons } = getProsCons(guide);

  if (!pros.length && !cons.length) {
    return null;
  }

  return (
    <section>
      <div className="section-head">
        <div>
          <p className="eyebrow">Fit check</p>
          <h2 className="mt-4">Pros &amp; cons at a glance</h2>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <ProsConsList title="Works well when" items={pros} tone="jade" />
        <ProsConsList title="Watch before choosing" items={cons} tone="ember" />
      </div>
    </section>
  );
}

function ProsConsList({
  title,
  items,
  tone,
}: {
  title: string;
  items: string[];
  tone: "jade" | "ember";
}) {
  const dot =
    tone === "jade"
      ? "bg-[var(--jade)]"
      : "bg-[var(--ember)]";
  return (
    <div className="card h-full p-6">
      <h3 className="flex items-center gap-2.5 font-[family-name:var(--font-display)] text-lg font-extrabold tracking-tight text-bone">
        <span className={`size-2 rounded-full ${dot}`} aria-hidden="true" />
        {title}
      </h3>
      <ul className="mt-5 space-y-3.5">
        {items.slice(0, 4).map((item) => (
          <li
            key={item}
            className="text-sm font-semibold leading-6 text-muted"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SearchIntentPanel({
  title,
  queries,
  className = "",
}: {
  title: string;
  queries: string[];
  className?: string;
}) {
  return (
    <section className={`card p-6 ${className}`}>
      <p className="eyebrow is-jade">{title}</p>
      <ul className="mt-5 grid gap-3 md:grid-cols-3">
        {queries.map((query) => (
          <li
            key={query}
            className="rounded-[var(--radius-sm)] border border-[var(--line)] bg-[rgba(244,237,225,0.025)] px-4 py-3 text-sm font-bold leading-6 text-bone"
          >
            {query}
          </li>
        ))}
      </ul>
    </section>
  );
}

function getProsCons(guide: Guide) {
  const explicitPros = guide.sections.find((section) => /pros/i.test(section.heading));
  const explicitCons = guide.sections.find((section) => /cons/i.test(section.heading));
  const fallbackPros = guide.sections.find((section) =>
    /best|good|common/i.test(section.heading),
  );
  const fallbackCons = guide.sections.find((section) =>
    /consider|watch|careful|risk|not ideal/i.test(section.heading),
  );

  return {
    pros:
      explicitPros?.bullets ??
      fallbackPros?.bullets ??
      [guide.summary],
    cons:
      explicitCons?.bullets ??
      fallbackCons?.bullets ??
      ["Compare size, placement, and long-term readability before booking."],
  };
}

function HubStructuredData({ hub, guides }: { hub: Hub; guides: Guide[] }) {
  const hubUrl = absoluteUrl(hub.path);
  const queries = getHubSearchQueries(hub.key);
  const json = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([
        { name: "Home", url: absoluteUrl("/") },
        { name: hub.title, url: hubUrl },
      ]),
      {
        "@type": "CollectionPage",
        "@id": `${hubUrl}#webpage`,
        url: hubUrl,
        name: hub.h1,
        description: hub.metaDescription,
        inLanguage: "en",
        isPartOf: websiteNode(),
        about: queries.map((query) => ({
          "@type": "Thing",
          name: query,
        })),
        mainEntity: {
          "@id": `${hubUrl}#guides`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${hubUrl}#guides`,
        name: `${hub.title} guides`,
        description: hub.intro,
        itemListElement: guides.map((guide, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: guide.title,
          url: absoluteUrl(getGuidePath(guide)),
        })),
      },
    ],
  };

  return <JsonLd data={json} />;
}

function GuideStructuredData({
  guide,
  hub,
  related,
}: {
  guide: Guide;
  hub: Hub;
  related: RelatedLink[];
}) {
  const path = getGuidePath(guide);
  const url = absoluteUrl(path);
  const image = absoluteUrl(getGuideImagePath(guide));
  const queries = getGuideSearchQueries(guide);
  const keywords = getGuideKeywords(guide);
  const json = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([
        { name: "Home", url: absoluteUrl("/") },
        { name: hub.title, url: absoluteUrl(hub.path) },
        { name: guide.title, url },
      ]),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: guide.metaTitle,
        description: guide.metaDescription,
        inLanguage: "en",
        isPartOf: websiteNode(),
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: image,
        },
        about: queries.map((query) => ({
          "@type": "Thing",
          name: query,
        })),
        mainEntity: {
          "@id": `${url}#article`,
        },
      },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: guide.title,
        description: guide.metaDescription,
        image,
        mainEntityOfPage: {
          "@id": `${url}#webpage`,
        },
        datePublished: siteConfig.lastModified,
        dateModified: siteConfig.lastModified,
        articleSection: hub.title,
        keywords: keywords.join(", "),
        about: queries.map((query) => ({
          "@type": "Thing",
          name: query,
        })),
        author: articleAuthorNode(),
        publisher: organizationNode(),
        isPartOf: websiteNode(),
        relatedLink: related.slice(0, 4).map((link) => absoluteUrl(link.href)),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: guide.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return <JsonLd data={json} />;
}

function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function breadcrumbList(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${siteConfig.url}#website`,
    url: siteConfig.url,
    name: siteConfig.name,
  };
}

function organizationNode() {
  return {
    "@type": "Organization",
    "@id": `${siteConfig.url}#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
  };
}

function articleAuthorNode() {
  return {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: editorialStandards.contentType,
  };
}
