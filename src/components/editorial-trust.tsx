import Link from "next/link";
import type { DeepGuideContent, HubDeepContent } from "@/data/guide-deep-content";
import { editorialStandards } from "@/lib/editorial";
import { ComparisonTable } from "./ui-blocks";

export function EditorialTrustPanel({
  context = "guide",
}: {
  context?: "guide" | "hub";
}) {
  return (
    <aside className="card p-6">
      <p className="eyebrow is-jade">How this page was built</p>
      <h2 className="mt-4 font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight text-bone">
        Editorial &amp; planning notes
      </h2>
      <dl className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <dt className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.14em] text-faint">
            Content type
          </dt>
          <dd className="mt-1.5 text-sm font-semibold leading-6 text-muted">
            {editorialStandards.contentType}
          </dd>
        </div>
        <div>
          <dt className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.14em] text-faint">
            Last updated
          </dt>
          <dd className="mt-1.5 text-sm font-semibold leading-6 text-muted">
            {editorialStandards.lastUpdatedLabel}
          </dd>
        </div>
        <div>
          <dt className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.14em] text-faint">
            Expert review
          </dt>
          <dd className="mt-1.5 text-sm font-semibold leading-6 text-muted">
            {editorialStandards.reviewStatus}
          </dd>
        </div>
        <div>
          <dt className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.14em] text-faint">
            Corrections
          </dt>
          <dd className="mt-1.5 text-sm font-semibold leading-6 text-muted">
            <a
              href={`mailto:${editorialStandards.correctionEmail}`}
              className="text-ember-2 transition-colors hover:text-ember"
            >
              {editorialStandards.correctionEmail}
            </a>
          </dd>
        </div>
      </dl>
      <p className="mt-5 text-sm leading-7 text-muted">
        {context === "hub"
          ? editorialStandards.painRatingMethod
          : `${editorialStandards.painRatingMethod} ${editorialStandards.durabilityMethod}`}
      </p>
      <p className="mt-3 text-sm leading-7 text-muted">
        {editorialStandards.imageNote}
      </p>
      <p className="mt-4 text-sm leading-7 text-muted">
        <Link href="/about" className="font-semibold text-ember-2 hover:text-ember">
          Read our editorial standards
        </Link>{" "}
        for scope, limitations, and how to use these guides before booking an
        artist.
      </p>
    </aside>
  );
}

export function DeepGuidePanel({ content }: { content: DeepGuideContent }) {
  const hasFitLists =
    Boolean(content.goodFitFor?.length) || Boolean(content.notIdealFor?.length);

  return (
    <section className="space-y-6">
      <div className="section-head">
        <div>
          <p className="eyebrow is-jade">Practical planning</p>
          <h2 className="mt-4">Decision details for this topic</h2>
        </div>
      </div>

      {content.decisionTable ? (
        <ComparisonTable table={content.decisionTable} />
      ) : null}

      {hasFitLists ? (
        <div className="grid gap-4 md:grid-cols-2">
          {content.goodFitFor?.length ? (
            <FitList title="Often a good fit when" items={content.goodFitFor} tone="jade" />
          ) : null}
          {content.notIdealFor?.length ? (
            <FitList title="Often not ideal when" items={content.notIdealFor} tone="ember" />
          ) : null}
        </div>
      ) : null}

      {content.sizeGuide?.length ? (
        <DetailCard title="Size & spacing notes" items={content.sizeGuide} />
      ) : null}

      {content.commonMistakes?.length ? (
        <DetailCard title="Common planning mistakes" items={content.commonMistakes} />
      ) : null}

      {content.referenceNote ? (
        <p className="text-sm leading-7 text-faint">{content.referenceNote}</p>
      ) : null}
    </section>
  );
}

export function HubDeepPanel({ content }: { content: HubDeepContent }) {
  return (
    <section className="space-y-6">
      {content.methodologyNote ? (
        <p className="max-w-3xl text-base leading-7 text-muted">
          {content.methodologyNote}
        </p>
      ) : null}
      {content.decisionTable ? (
        <ComparisonTable table={content.decisionTable} />
      ) : null}
      {content.commonMistakes?.length ? (
        <DetailCard title="Common pain-chart mistakes" items={content.commonMistakes} />
      ) : null}
    </section>
  );
}

function FitList({
  title,
  items,
  tone,
}: {
  title: string;
  items: string[];
  tone: "jade" | "ember";
}) {
  const dot = tone === "jade" ? "bg-[var(--jade)]" : "bg-[var(--ember)]";

  return (
    <div className="card h-full p-6">
      <h3 className="flex items-center gap-2.5 font-[family-name:var(--font-display)] text-lg font-extrabold tracking-tight text-bone">
        <span className={`size-2 rounded-full ${dot}`} aria-hidden="true" />
        {title}
      </h3>
      <ul className="mt-5 space-y-3.5">
        {items.map((item) => (
          <li key={item} className="text-sm font-semibold leading-6 text-muted">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DetailCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="card p-6">
      <h3 className="font-[family-name:var(--font-display)] text-lg font-extrabold tracking-tight text-bone">
        {title}
      </h3>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="border-l-2 border-[var(--ember-deep)] py-1 pl-3.5 text-sm font-semibold leading-6 text-muted"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
