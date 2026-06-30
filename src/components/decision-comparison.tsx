"use client";

import { useMemo, useState } from "react";
import type { DecisionGuideSummary } from "@/data/guides";

export function DecisionComparisonPanel({
  current,
  alternatives,
}: {
  current: DecisionGuideSummary;
  alternatives: DecisionGuideSummary[];
}) {
  const options = useMemo(() => {
    const seen = new Set<string>();

    return [current, ...alternatives].filter((item) => {
      if (seen.has(item.href)) return false;

      seen.add(item.href);
      return true;
    });
  }, [alternatives, current]);
  const [selectedHref, setSelectedHref] = useState(current.href);
  const [query, setQuery] = useState("");
  const selected = options.find((item) => item.href === selectedHref) ?? current;
  const searchResults = useMemo(() => {
    const normalizedQuery = normalizeSearch(query);

    if (!normalizedQuery) {
      return options;
    }

    return options
      .map((item) => ({
        item,
        score: scoreGuideMatch(item, normalizedQuery),
      }))
      .filter((match) => match.score > 0)
      .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
      .map((match) => match.item);
  }, [options, query]);

  function chooseGuide(item: DecisionGuideSummary) {
    setSelectedHref(item.href);
    setQuery(item.title);
  }

  return (
    <section className="section" aria-labelledby="decision-comparison-title">
      <div className="comparison-panel grid gap-8 overflow-hidden rounded-[var(--radius)] border border-[var(--line-strong)] bg-[var(--surface)] p-6 md:p-8 lg:grid-cols-[19rem_minmax(0,1fr)]">
        <div className="lg:border-r lg:border-[var(--line)] lg:pr-8">
          <p className="eyebrow is-jade">Interactive · Compare</p>
          <h2
            id="decision-comparison-title"
            className="mt-4 font-[family-name:var(--font-display)] text-2xl font-extrabold leading-tight tracking-tight text-bone"
          >
            Read the decision signals
          </h2>
          <label
            htmlFor="guide-search"
            className="mt-7 block font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.16em] text-faint"
          >
            Search a guide
          </label>
          <div className="decision-search mt-2">
            <input
              id="guide-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && searchResults[0]) {
                  event.preventDefault();
                  chooseGuide(searchResults[0]);
                }
              }}
              className="field decision-search-input"
              placeholder="Type medusa, rib pain..."
              autoComplete="off"
              aria-controls="guide-search-results"
              aria-describedby="guide-search-status"
            />
            <p id="guide-search-status" className="sr-only" aria-live="polite">
              {searchResults.length
                ? `${searchResults.length} matching guides`
                : "No matching guides"}
            </p>
            <div
              id="guide-search-results"
              className="decision-search-results"
              role="listbox"
              aria-label="Matching tattoo guides"
            >
              {searchResults.length ? (
                searchResults.map((item) => {
                  const isSelected = item.href === selected.href;

                  return (
                    <button
                      key={item.href}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={
                        isSelected
                          ? "decision-search-option is-selected"
                          : "decision-search-option"
                      }
                      onClick={() => chooseGuide(item)}
                    >
                      <span>{item.title}</span>
                      <span>{item.category}</span>
                    </button>
                  );
                })
              ) : (
                <p className="decision-search-empty">No matching guide</p>
              )}
            </div>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.16em] text-ember-2">
                Score breakdown
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-bone">
                {selected.title}
              </h3>
            </div>
            <span className="chip">{selected.category}</span>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {selected.profile.scoreBreakdown.map((score) => (
              <div key={score.label}>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-sm font-bold text-bone">{score.label}</p>
                  <p className="font-[family-name:var(--font-mono)] text-sm font-bold text-ember-2">
                    {score.value}
                  </p>
                </div>
                <div className="meter mt-2.5">
                  <span style={{ width: `${score.percent}%` }} />
                </div>
                <p className="mt-2 text-xs leading-5 text-faint">{score.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function scoreGuideMatch(item: DecisionGuideSummary, normalizedQuery: string) {
  const tokens = normalizedQuery.split(" ").filter(Boolean);
  const title = normalizeSearch(item.title);
  const category = normalizeSearch(item.category);
  const summary = normalizeSearch(item.summary);
  const path = normalizeSearch(item.href.replaceAll("/", " "));

  return tokens.reduce((total, token) => {
    const score = Math.max(
      scoreTokenMatch(token, title) * 3,
      scoreTokenMatch(token, path) * 2,
      scoreTokenMatch(token, category) * 1.5,
      scoreTokenMatch(token, summary),
    );

    return score > 0 ? total + score : -1000;
  }, 0);
}

function scoreTokenMatch(token: string, value: string) {
  if (!value) return 0;
  if (value === token) return 120;
  if (value.startsWith(token)) return 100;
  if (value.split(" ").some((word) => word.startsWith(token))) return 84;
  if (value.includes(token)) return 68;

  return scoreSequentialMatch(token, value);
}

function scoreSequentialMatch(token: string, value: string) {
  let tokenIndex = 0;
  let gaps = 0;
  let previousMatch = -1;

  for (let valueIndex = 0; valueIndex < value.length && tokenIndex < token.length; valueIndex += 1) {
    if (value[valueIndex] !== token[tokenIndex]) continue;

    if (previousMatch >= 0) {
      gaps += valueIndex - previousMatch - 1;
    }

    previousMatch = valueIndex;
    tokenIndex += 1;
  }

  if (tokenIndex !== token.length) return 0;

  return Math.max(16, 58 - gaps * 2 - value.length * 0.2);
}

function normalizeSearch(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
