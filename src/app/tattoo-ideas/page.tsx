import type { Metadata } from "next";
import { Breadcrumbs, CTASection, EditorialImage, GuideCard } from "@/components/ui-blocks";
import { hubs, ideaLinks, tattooIdeasHeroImage } from "@/data/guides";
import { absoluteUrl, siteConfig } from "@/lib/site";

const title =
  "Tattoo Ideas for Small Symbols, Forearms, Fine Line & Meaningful Designs";
const description =
  "Find tattoo ideas by meaning, placement, style, and readability: small symbols, forearm tattoos, fine line ideas, and meaningful designs.";
const image = absoluteUrl(tattooIdeasHeroImage);
const keywords = [
  "tattoo ideas",
  "small tattoo ideas",
  "forearm tattoo ideas",
  "fine line tattoo ideas",
  "meaningful tattoo ideas",
];
const ideaSearchQueries = [
  "Small tattoo ideas",
  "Forearm tattoo ideas",
  "Fine line tattoo ideas",
  "Meaningful tattoo ideas",
  "Simple tattoo symbols",
  "First tattoo ideas",
];

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  description,
  keywords,
  alternates: {
    canonical: "/tattoo-ideas/",
  },
  openGraph: {
    title,
    description,
    url: absoluteUrl("/tattoo-ideas/"),
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: image,
        width: 1448,
        height: 1086,
        alt: "Tattoo ideas visual guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

export default function TattooIdeasPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <div className="shell grid items-center gap-10 pb-12 pt-28 md:grid-cols-[1fr_0.85fr] md:pb-16 md:pt-32">
          <div>
            <div className="reveal reveal-1">
              <Breadcrumbs
                items={[{ label: "Home", href: "/" }, { label: "Tattoo Ideas" }]}
              />
            </div>
            <p className="eyebrow reveal reveal-1 mt-6">Direction first</p>
            <h1 className="display-hero reveal reveal-1 mt-5 text-bone">
              Tattoo <span className="ember-text">ideas</span>
            </h1>
            <p className="lead reveal reveal-2 mt-6 max-w-xl">
              Small symbols, forearm ideas, fine line concepts, and meaningful
              tattoo directions organized by the decision behind the design.
            </p>
          </div>
          <div className="reveal reveal-3">
            <EditorialImage
              src={tattooIdeasHeroImage}
              alt="Tattoo idea flash sheets laid out on a table"
              label="Idea directions"
              aspect="aspect-[5/4]"
              preload
            />
          </div>
        </div>
      </section>

      <section className="section" id="small-symbols">
        <div className="section-head">
          <div>
            <p className="eyebrow is-jade">Search paths</p>
            <h2 className="mt-4">Tattoo idea searches covered</h2>
          </div>
        </div>
        <ul className="mb-10 grid gap-3 md:grid-cols-3">
          {ideaSearchQueries.map((query) => (
            <li
              key={query}
              className="rounded-[var(--radius-sm)] border border-[var(--line)] bg-[rgba(244,237,225,0.025)] px-4 py-3 text-sm font-bold leading-6 text-bone"
            >
              {query}
            </li>
          ))}
        </ul>

        <div className="section-head">
          <div>
            <p className="eyebrow is-jade">Idea list</p>
            <h2 className="mt-4">Start with a direction</h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {ideaLinks.map((link) => (
            <GuideCard
              key={link.href}
              title={link.title}
              summary={link.summary}
              href={link.href}
            />
          ))}
        </div>
      </section>

      <div className="section">
        <CTASection
          title="Pick the practical fit before the visual reference"
          description="Narrow the meaning, placement, style, and durability tradeoffs before choosing a final visual direction."
          primary={{ label: "Browse meanings", href: hubs.meanings.path }}
          secondary={{ label: "View pain chart", href: hubs.pain.path }}
        />
      </div>
      <TattooIdeasStructuredData />
    </main>
  );
}

function TattooIdeasStructuredData() {
  const url = absoluteUrl("/tattoo-ideas/");
  const json = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Tattoo Ideas",
            item: url,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "en",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${siteConfig.url}#website`,
          url: siteConfig.url,
          name: siteConfig.name,
        },
        about: ideaSearchQueries.map((keyword) => ({
          "@type": "Thing",
          name: keyword,
        })),
        mainEntity: {
          "@id": `${url}#ideas`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#ideas`,
        name: "Tattoo idea directions",
        itemListElement: ideaLinks.map((link, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: link.title,
          url: absoluteUrl(link.href),
        })),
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
