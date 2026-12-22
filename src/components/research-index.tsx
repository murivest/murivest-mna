"use client";

/** Searchable, filterable research index. Client state only; the article
 *  data itself is static. */
import { useMemo, useState } from "react";
import type { Article } from "../content/types";
import { ARTICLE_CATEGORIES, articleKind } from "../content";
import { ResearchCard } from "./research-view";

const KINDS = ["All", "Briefing", "Playbook", "Research"] as const;

export default function ResearchIndex({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [kind, setKind] = useState<string>("All");

  const categories = ["All", ...ARTICLE_CATEGORIES.filter((c) => c !== "All")];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (category !== "All" && a.category !== category) return false;
      if (kind !== "All" && articleKind(a) !== kind) return false;
      if (!q) return true;
      const hay = [a.title, a.dek, a.category, articleKind(a), ...(a.keyPoints ?? []), ...(a.topics ?? [])]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [articles, query, category, kind]);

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
        <div className="research-chips" role="group" aria-label="Filter by format">
          {KINDS.map((k) => (
            <button
              key={k}
              type="button"
              className={`chip-btn${kind === k ? " chip-btn--on" : ""}`}
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
            >
              {k === "All" ? "All formats" : k === "Briefing" ? "Briefings" : k === "Playbook" ? "Playbooks" : "Research papers"}
            </button>
          ))}
        </div>
        <div className="research-chips research-chips--topics" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip-btn${category === c ? " chip-btn--on" : ""}`}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c === "All" ? "All topics" : c.charAt(0) + c.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
        <p className="research-count" role="status" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "paper" : "papers"}
          {category !== "All" ? ` in ${category.charAt(0) + category.slice(1).toLowerCase()}` : ""}
          {kind !== "All" ? ` · ${kind.toLowerCase()}s` : ""}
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
          No papers match that search. Try a broader term, or clear the filters — the full library is
          available under “All formats”.
        </p>
      )}
    </div>
  );
}
