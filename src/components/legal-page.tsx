import Link from "next/link";
import { legalPages, type LegalPage as LegalPageData } from "@/data/legal-pages";
import { Breadcrumbs } from "./ui-blocks";

export function LegalPage({ page }: { page: LegalPageData }) {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <div className="shell pb-12 pt-28 md:pb-16 md:pt-32">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: page.shortTitle }]} />
          <p className="eyebrow mt-8">{page.eyebrow}</p>
          <h1 className="h1 mt-5 max-w-4xl text-bone">{page.title}</h1>
          <p className="lead mt-5 max-w-3xl">{page.summary}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            <span className="chip">Updated {page.updated}</span>
            <span className="chip">Planning resource</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)] lg:items-start">
          <aside className="card-glass p-6 lg:sticky lg:top-28">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-ember-2">
              Compliance pages
            </p>
            <nav aria-label="Compliance pages" className="mt-5 grid gap-2">
              {legalPages.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`rounded-[var(--radius-sm)] border px-4 py-3 text-sm font-bold transition-colors duration-300 ${
                    item.slug === page.slug
                      ? "border-[var(--ember)] bg-[rgba(232,106,60,0.1)] text-ember-2"
                      : "border-[var(--line)] bg-[rgba(244,237,225,0.03)] text-muted hover:border-[var(--line-strong)] hover:text-bone"
                  }`}
                >
                  {item.title}
                </Link>
              ))}
            </nav>
            <p className="mt-5 text-xs leading-6 text-faint">
              These pages describe the site, how to contact it, and the limits of
              general tattoo planning content.
            </p>
          </aside>

          <article className="overflow-hidden rounded-[var(--radius)] border border-[var(--line)]">
            {page.sections.map((section, index) => (
              <section
                key={section.heading}
                className={`bg-[var(--surface)] px-5 py-7 md:px-7 md:py-8 ${
                  index === 0 ? "" : "border-t border-[var(--line)]"
                }`}
              >
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold leading-tight tracking-tight text-bone">
                  {section.heading}
                </h2>
                {section.body?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 max-w-3xl text-base leading-7 text-muted"
                  >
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
            ))}
          </article>
        </div>
      </section>
    </main>
  );
}
