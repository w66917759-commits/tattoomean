import Image from "next/image";
import Link from "next/link";
import type {
  ComparisonTable as ComparisonTableData,
  DecisionProfile,
  Faq,
  RelatedLink,
  SnapshotItem,
} from "@/data/guides";

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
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

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-faint"
    >
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 ? <span className="text-[var(--line-strong)]">/</span> : null}
            {item.href ? (
              <Link
                href={item.href}
                className="transition-colors duration-300 hover:text-ember-2"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-muted">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function TagChips({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span key={tag} className="chip">
          {tag}
        </span>
      ))}
    </div>
  );
}

export function EditorialImage({
  src,
  alt,
  label,
  className = "",
  preload = false,
  aspect = "aspect-[4/3]",
  imageCredit,
}: {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  preload?: boolean;
  aspect?: string;
  imageCredit?: string;
}) {
  return (
    <figure className={`framed bg-[var(--surface)] ${className}`}>
      <div className={`relative ${aspect} overflow-hidden`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 620px"
          preload={preload}
          className="object-cover"
          style={{ filter: "saturate(0.92) contrast(1.02)" }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(13,10,7,0.55)] via-transparent to-transparent" />
      </div>
      {label || imageCredit ? (
        <figcaption className="flex items-center gap-2 border-t border-[var(--line)] px-4 py-3 font-[family-name:var(--font-mono)] text-[0.68rem] uppercase tracking-[0.16em] text-faint">
          <span className="marquee-dot" aria-hidden="true" />
          {label}
          {imageCredit ? (
            <span className="mt-1 block normal-case tracking-normal text-faint">
              {imageCredit}
            </span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function QuickAnswerCard({
  label = "Quick Answer",
  answer,
}: {
  label?: string;
  answer: string;
}) {
  return (
    <aside className="quick-answer-card card-glass self-start p-6">
      <p className="eyebrow">{label}</p>
      <p className="mt-4 text-lg font-semibold leading-7 text-bone">{answer}</p>
    </aside>
  );
}

export function DecisionScoreGrid({ profile }: { profile: DecisionProfile }) {
  const cards: [string, string][] = [
    ["Pain", profile.pain],
    ["Visibility", profile.visibility],
    ["Durability", profile.durability],
    ["First-timer fit", profile.firstTimer],
    ["Best placements", profile.bestPlacements],
    ["Best styles", profile.bestStyles],
  ];

  return (
    <div className="grid gap-px overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
      {cards.map(([label, value], index) => (
        <div
          key={label}
          className={`bg-[var(--surface)] p-4 ${index > 3 ? "sm:col-span-2" : ""}`}
        >
          <p className="font-[family-name:var(--font-mono)] text-[0.64rem] uppercase tracking-[0.14em] text-faint">
            {label}
          </p>
          <p className="mt-1.5 text-sm font-bold leading-6 text-bone">{value}</p>
        </div>
      ))}
    </div>
  );
}

export function SnapshotGrid({ items }: { items: SnapshotItem[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div key={`${item.label}-${item.value}`} className="card p-4">
          <p className="font-[family-name:var(--font-mono)] text-[0.64rem] uppercase tracking-[0.14em] text-faint">
            {item.label}
          </p>
          <p className="mt-2 text-base font-bold leading-6 text-bone">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export function DecisionFactsTable({ profile }: { profile: DecisionProfile }) {
  const rows: [string, string, string][] = [
    ["Pain", profile.pain, "Session comfort and placement intensity"],
    ["Visibility", profile.visibility, "How noticeable the tattoo may be"],
    ["Durability", profile.durability, "Long-term visual readability"],
    ["First-timer fit", profile.firstTimer, "Beginner planning fit"],
    ["Best placements", profile.bestPlacements, "Where this idea tends to work"],
    ["Best styles", profile.bestStyles, "Styles that match the decision"],
  ];

  return (
    <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--line)]">
      <div className="overflow-x-auto">
        <table className="data-table min-w-full">
          <thead>
            <tr>
              <th>Signal</th>
              <th>Verdict</th>
              <th>Why it matters</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([signal, verdict, note]) => (
              <tr key={signal}>
                <th
                  scope="row"
                  data-label="Signal"
                  className="font-extrabold text-bone"
                >
                  {signal}
                </th>
                <td data-label="Verdict" className="font-semibold text-muted">
                  {verdict}
                </td>
                <td data-label="Why it matters" className="text-faint">
                  {note}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function InfoCard({
  title,
  children,
  href,
}: {
  title: string;
  children: React.ReactNode;
  href?: string;
}) {
  const content = (
    <div className="card card-hover group h-full p-6">
      <h3 className="font-[family-name:var(--font-display)] text-lg font-extrabold tracking-tight text-bone">
        {title}
      </h3>
      <div className="mt-2.5 text-sm leading-6 text-muted">{children}</div>
      {href ? (
        <span className="link-arrow mt-5">
          Open <ArrowIcon />
        </span>
      ) : null}
    </div>
  );

  return href ? (
    <Link href={href} className="block h-full">
      {content}
    </Link>
  ) : (
    content
  );
}

export function GuideCard({
  title,
  summary,
  href,
  tags = [],
  eyebrow,
  image,
  index,
}: {
  title: string;
  summary: string;
  href: string;
  tags?: string[];
  eyebrow?: string;
  image?: string;
  index?: number;
}) {
  if (image) {
    return (
      <Link href={href} className="tile group aspect-[16/11] sm:aspect-[5/6]">
        <div className="tile-media">
          <Image
            src={image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
            className="object-cover"
          />
        </div>
        <span className="tile-corner" aria-hidden="true">
          <ArrowIcon />
        </span>
        <div className="tile-body justify-between p-6">
          <span className="font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.18em] text-ember-2">
            {typeof index === "number"
              ? String(index + 1).padStart(2, "0")
              : eyebrow}
          </span>
          <div>
            {eyebrow && typeof index === "number" ? (
              <span className="font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.16em] text-faint">
                {eyebrow}
              </span>
            ) : null}
            <h3 className="tile-title mt-2 text-2xl">{title}</h3>
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">
              {summary}
            </p>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={href} className="card card-hover group flex h-full flex-col p-6">
      {eyebrow ? (
        <span className="font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.16em] text-ember-2">
          {eyebrow}
        </span>
      ) : null}
      <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-xl font-extrabold leading-tight tracking-tight text-bone">
        {title}
      </h3>
      <p className="mt-2.5 flex-1 text-sm leading-6 text-muted">{summary}</p>
      {tags.length ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.slice(0, 3).map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>
      ) : null}
      <span className="link-arrow mt-5">
        Read guide <ArrowIcon />
      </span>
    </Link>
  );
}

export function ComparisonTable({ table }: { table: ComparisonTableData }) {
  return (
    <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--line)]">
      <div className="overflow-x-auto">
        <table className="data-table min-w-full">
          <thead>
            <tr>
              {table.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.join("-")}>
                {row.map((cell, index) => (
                  <td
                    key={`${cell}-${index}`}
                    data-label={table.columns[index]}
                    className={
                      index === 0
                        ? "font-extrabold text-bone"
                        : "font-semibold text-muted"
                    }
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function FAQSection({ faqs }: { faqs: Faq[] }) {
  return (
    <section className="section" id="faqs">
      <div className="section-head">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-4">Common questions</h2>
        </div>
      </div>
      <div className="grid gap-3">
        {faqs.map((faq) => (
          <details key={faq.question} className="group card p-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-bone">
              {faq.question}
              <span className="grid size-7 flex-none place-items-center rounded-full border border-[var(--line-strong)] text-ember-2 transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-4 text-sm leading-7 text-muted">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function RelatedGuides({ links }: { links: RelatedLink[] }) {
  if (!links.length) {
    return null;
  }

  return (
    <section className="section">
      <div className="section-head">
        <div>
          <p className="eyebrow">Related guides</p>
          <h2 className="mt-4">Keep comparing</h2>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {links.slice(0, 4).map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="card card-hover group flex items-start justify-between gap-4 p-5"
          >
            <span>
              <span className="block font-[family-name:var(--font-display)] text-lg font-extrabold tracking-tight text-bone">
                {link.title}
              </span>
              <span className="mt-1.5 block text-sm leading-6 text-muted">
                {link.summary}
              </span>
            </span>
            <span className="mt-1 flex-none text-ember-2 transition-transform duration-300 group-hover:translate-x-1">
              <ArrowIcon />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function CTASection({
  title,
  description,
  primary,
  secondary,
}: {
  title: string;
  description: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden rounded-[var(--radius)] border border-[var(--line-strong)] bg-[var(--surface)] p-8 md:p-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(232,106,60,0.35),transparent_65%)] blur-2xl"
      />
      <div className="relative grid gap-8 md:grid-cols-[1.4fr_auto] md:items-center">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold leading-[0.98] tracking-tight text-bone md:text-4xl">
            {title}
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={primary.href} className="btn btn-ember">
            {primary.label}
          </Link>
          {secondary ? (
            <Link href={secondary.href} className="btn btn-ghost">
              {secondary.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
