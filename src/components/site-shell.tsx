import Link from "next/link";
import { hubs } from "@/data/guides";
import { legalPages } from "@/data/legal-pages";
import { siteConfig } from "@/lib/site";

const navItems = [
  hubs.meanings,
  hubs.pain,
  hubs.placement,
  hubs.styles,
  hubs.durability,
];

const mobileNavLabels: Record<string, string> = {
  meanings: "Meanings",
  pain: "Pain",
  placement: "Placement",
  styles: "Styles",
  durability: "Aging",
};

const complianceSignals = [
  "Independent guide",
  "No medical advice",
  "Reader contact",
  "Clear terms",
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[rgba(20,17,13,0.72)] backdrop-blur-xl">
      <div className="shell flex items-center justify-between gap-4 py-3.5">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Tattoo Decision Guide — home"
        >
          <span className="grid size-10 place-items-center rounded-xl border border-[var(--line-strong)] bg-[var(--surface-2)] font-[family-name:var(--font-display)] text-base font-extrabold text-[var(--ember-2)] transition-colors duration-300 group-hover:text-[var(--ember)]">
            T
          </span>
          <span className="leading-tight">
            <span className="block font-[family-name:var(--font-display)] text-base font-extrabold tracking-tight text-bone">
              Tattoo
            </span>
            <span className="block font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.24em] text-faint">
              Decision Guide
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.path}
              className="rounded-full px-3.5 py-2 text-sm font-semibold text-muted transition-colors duration-300 hover:bg-[rgba(244,237,225,0.05)] hover:text-bone"
            >
              {item.title.replace(" Guide", "")}
            </Link>
          ))}
        </nav>

        <Link href={hubs.meanings.path} className="header-cta btn btn-ember">
          Start exploring
        </Link>
      </div>

      {/* compact nav for small screens */}
      <nav
        aria-label="Sections"
        className="mobile-scroll mobile-section-nav shell flex gap-2 overflow-x-auto pb-3 lg:hidden"
      >
        {navItems.map((item) => (
          <Link key={item.key} href={item.path} className="chip whitespace-nowrap">
            {mobileNavLabels[item.key] ?? item.title.replace(" Guide", "")}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-[var(--space-section)] border-t border-[var(--line)] bg-[rgba(20,17,13,0.72)]">
      <div className="shell grid gap-12 py-16 lg:grid-cols-[1.05fr_2fr]">
        <div className="max-w-xl">
          <p className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-bone">
            {siteConfig.name}
          </p>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted">
            Decide with intent. Compare meaning, pain, placement, style, and
            long-term readability before the needle ever touches skin.
          </p>

          <div className="mt-7 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--line)]">
            {complianceSignals.map((signal) => (
              <div
                key={signal}
                className="bg-[rgba(244,237,225,0.035)] px-4 py-3"
              >
                <span className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.14em] text-faint">
                  {signal}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-5 max-w-md text-xs leading-6 text-faint">
            General tattoo planning information only. For medical concerns,
            aftercare issues, allergies, or final design decisions, consult a
            qualified professional.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            <Link href={hubs.meanings.path} className="btn btn-ghost">
              Browse meanings
            </Link>
            <Link href="/tattoo-ideas/" className="btn btn-ghost">
              Tattoo ideas
            </Link>
          </div>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <FooterGroup
            title="Explore"
            links={[
              ["Tattoo Meanings", hubs.meanings.path],
              ["Tattoo Pain Chart", hubs.pain.path],
              ["Tattoo Ideas", "/tattoo-ideas/"],
            ]}
          />
          <FooterGroup
            title="Compare"
            links={[
              ["Placement Guide", hubs.placement.path],
              ["Tattoo Styles", hubs.styles.path],
              ["Durability Guide", hubs.durability.path],
            ]}
          />
          <FooterGroup
            title="Popular"
            links={[
              ["Medusa Meaning", "/tattoo-meanings/medusa-tattoo-meaning/"],
              ["Forearm Tattoos", "/tattoo-placement/forearm-tattoos/"],
              ["Fine Line Aging", "/tattoo-durability/fine-line-tattoo-aging/"],
            ]}
          />
          <FooterGroup
            title="Compliance"
            links={legalPages.map((page) => [page.shortTitle, page.path])}
          />
        </div>
      </div>
      <div className="shell flex flex-col gap-4 border-t border-[var(--line)] py-6 lg:flex-row lg:items-center lg:justify-between">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-faint">
          © {siteConfig.copyrightYear} {siteConfig.name}
        </p>
        <nav
          aria-label="Legal navigation"
          className="flex flex-wrap gap-x-4 gap-y-2"
        >
          {legalPages.map((page) => (
            <Link
              key={page.path}
              href={page.path}
              className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-faint transition-colors duration-300 hover:text-ember-2"
            >
              {page.shortTitle}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

function FooterGroup({
  title,
  links,
}: {
  title: string;
  links: [string, string][];
}) {
  return (
    <div>
      <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-ember-2">
        {title}
      </p>
      <ul className="mt-5 space-y-3">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link
              href={href}
              className="text-sm font-semibold text-muted transition-colors duration-300 hover:text-bone"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
