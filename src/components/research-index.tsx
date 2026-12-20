"use client";

/** Searchable, filterable research index. Client state only; the article
 *  data itself is static. */
import { useMemo, useState } from "react";
import type { Article } from "../content/types";
import { ResearchCard } from "./research-view";

const CATEGORIES = [
  "All",
  "VALUATION",
  "CAPITAL",
  "TRANSACTION STRUCTURES",
  "REGULATION",
  "DEAL PROCESS",
  "CORPORATE FINANCE",
] as const;

export default function ResearchIndex({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (category !== "All" && a.category !== category) return false;
      if (!q) return true;
      const hay = [a.title, a.dek, a.category, ...(a.keyPoints ?? [])].join(" ").toLowerCase();
      return hay.includes(q);
    });
  }, [articles, query, category]);

  return (
    <div className="research-index">
      <div className="research-controls">
        <div className="field field--search">
          <label className="visually-hidden" htmlFor="research-search">
            Search the research library
          </label>
          <input
            id="research-search"
            type="search"
            placeholder="Search titles, summaries and key points…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="research-chips" role="group" aria-label="Filter by category">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip-btn${category === c ? " chip-btn--on" : ""}`}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c === "All" ? "All" : c.charAt(0) + c.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
        <p className="research-count" role="status" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "paper" : "papers"}
          {category !== "All" ? ` in ${category.charAt(0) + category.slice(1).toLowerCase()}` : ""}
          {query.trim() ? ` matching “${query.trim()}”` : ""}
        </p>
      </div>
      {filtered.length > 0 ? (
        <div className="research-grid">
          {filtered.map((a) => (
            <ResearchCard key={a.slug} article={a} path={"/research/" + a.slug} />
          ))}
        </div>
      ) : (
        <p className="research-empty">
          No papers match that search. Try a broader term, or clear the filter — the full library is
          small by design.
        </p>
      )}
    </div>
  );
}
