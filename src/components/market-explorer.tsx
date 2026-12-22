"use client";

/** Filterable deal and IPO intelligence explorer. Static public data, client
 *  state only: tabs, search, region and sector filters. Tables are wrapped in
 *  a keyboard-scrollable region; every row also carries its own note. */
import { useMemo, useState } from "react";
import {
  COMPLETED_DEALS,
  IPOS,
  WATCH_DEALS,
  DATA_CUTOFF_LONG,
  type Region,
} from "../content/market-data";

type Tab = "completed" | "watch" | "ipo";

const TABS: Array<{ id: Tab; label: string; count: number }> = [
  { id: "completed", label: "Completed M&A", count: COMPLETED_DEALS.length },
  { id: "watch", label: "Deal watch", count: WATCH_DEALS.length },
  { id: "ipo", label: "IPO monitor", count: IPOS.length },
];

const REGIONS: Array<Region | "All"> = ["All", "Americas", "Europe", "Asia-Pacific", "Middle East & Africa"];

function uniqueSectors(rows: Array<{ sector: string }>) {
  return ["All", ...Array.from(new Set(rows.map((r) => r.sector))).sort()];
}

export default function MarketExplorer() {
  const [tab, setTab] = useState<Tab>("completed");
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<Region | "All">("All");
  const [sector, setSector] = useState("All");

  const rows = tab === "completed" ? COMPLETED_DEALS : tab === "watch" ? WATCH_DEALS : IPOS;
  const sectors = useMemo(() => uniqueSectors(rows), [rows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (region !== "All" && r.region !== region) return false;
      if (sector !== "All" && r.sector !== sector) return false;
      if (!q) return true;
      const text =
        tab === "ipo"
          ? `${(r as (typeof IPOS)[number]).company} ${(r as (typeof IPOS)[number]).exchange} ${(r as (typeof IPOS)[number]).country} ${(r as (typeof IPOS)[number]).sector} ${(r as (typeof IPOS)[number]).note}`
          : `${(r as (typeof COMPLETED_DEALS)[number]).acquirer} ${(r as (typeof COMPLETED_DEALS)[number]).target} ${(r as (typeof COMPLETED_DEALS)[number]).sector} ${(r as (typeof COMPLETED_DEALS)[number]).note}`;
      return text.toLowerCase().includes(q);
    });
  }, [rows, tab, query, region, sector]);

  function switchTab(next: Tab) {
    setTab(next);
    setSector("All");
    setRegion("All");
    setQuery("");
  }

  return (
    <div className="explorer" id="tracker">
      <div className="explorer-bar" role="tablist" aria-label="Market intelligence dataset">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls="explorer-panel"
            className={`explorer-tab${tab === t.id ? " explorer-tab--on" : ""}`}
            onClick={() => switchTab(t.id)}
          >
            <span>{t.label}</span>
            <span className="explorer-tab-count">{t.count}</span>
          </button>
        ))}
      </div>

      <div className="explorer-controls">
        <div className="field field--search">
          <label className="visually-hidden" htmlFor="market-search">
            Search companies, sectors or notes
          </label>
          <input
            id="market-search"
            type="search"
            placeholder="Search company, sector or note…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="explorer-selects">
          <label className="select-wrap">
            <span>Region</span>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value as Region | "All")}
            >
              {REGIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>
          <label className="select-wrap">
            <span>Sector</span>
            <select value={sector} onChange={(e) => setSector(e.target.value)}>
              {sectors.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="explorer-count" role="status" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "entry" : "entries"}
        </p>
      </div>

      <div
        id="explorer-panel"
        role="tabpanel"
        aria-labelledby={`tab-${tab}`}
        className="explorer-panel"
      >
        {filtered.length === 0 ? (
          <p className="research-empty">No entries match those filters. Clear the search or choose “All” sectors.</p>
        ) : tab === "ipo" ? (
          <div className="table-scroll" tabIndex={0} role="region" aria-label="IPO monitor table">
            <table className="data-table">
              <caption className="visually-hidden">Global IPO monitor, 2026</caption>
              <thead>
                <tr>
                  <th scope="col">Company</th>
                  <th scope="col">Exchange</th>
                  <th scope="col">Listing date</th>
                  <th scope="col">Base proceeds</th>
                  <th scope="col">Final / notes</th>
                </tr>
              </thead>
              <tbody>
                {(filtered as typeof IPOS).map((r) => (
                  <tr key={r.id}>
                    <th scope="row">
                      <span className="data-name">{r.company}</span>
                      <span className="data-sub">{r.sector} · {r.country} · {r.listingType}</span>
                      <span className="data-note">{r.note}</span>
                    </th>
                    <td data-label="Exchange">{r.exchange}</td>
                    <td data-label="Listing date">{r.listingDate}</td>
                    <td data-label="Base proceeds" className="data-value">{r.proceedsDisplay}</td>
                    <td data-label="Final / notes">
                      <span className="data-final">{r.finalDisplay}</span>
                      <span className="data-source">{r.source}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="table-scroll" tabIndex={0} role="region" aria-label={tab === "completed" ? "Completed M&A table" : "Deal watch table"}>
            <table className="data-table">
              <caption className="visually-hidden">
                {tab === "completed" ? "Large M&A transactions completed in 2026" : "Large M&A transactions announced and pending"}
              </caption>
              <thead>
                <tr>
                  <th scope="col">Acquirer / target</th>
                  <th scope="col">Sector</th>
                  <th scope="col">Value</th>
                  {tab === "completed" ? (
                    <>
                      <th scope="col">Announced</th>
                      <th scope="col">Completed</th>
                    </>
                  ) : (
                    <>
                      <th scope="col">Announced</th>
                      <th scope="col">Expected / status</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {tab === "completed"
                  ? (filtered as typeof COMPLETED_DEALS).map((r) => (
                      <tr key={r.id}>
                        <th scope="row">
                          <span className="data-name">{r.acquirer} <span aria-hidden="true">/</span> {r.target}</span>
                          <span className="data-sub">{r.region} · {r.basis}</span>
                          <span className="data-note">{r.note}</span>
                        </th>
                        <td data-label="Sector">{r.sector}</td>
                        <td data-label="Value" className="data-value">{r.valueDisplay}</td>
                        <td data-label="Announced">{r.announced}</td>
                        <td data-label="Completed">
                          <span className="status-pill status-pill--done">{r.completed}</span>
                          <span className="data-source">{r.source}</span>
                        </td>
                      </tr>
                    ))
                  : (filtered as typeof WATCH_DEALS).map((r) => (
                      <tr key={r.id}>
                        <th scope="row">
                          <span className="data-name">{r.acquirer} <span aria-hidden="true">/</span> {r.target}</span>
                          <span className="data-sub">{r.region} · {r.basis}</span>
                          <span className="data-note">{r.note}</span>
                        </th>
                        <td data-label="Sector">{r.sector}</td>
                        <td data-label="Value" className="data-value">{r.valueDisplay}</td>
                        <td data-label="Announced">{r.announced}</td>
                        <td data-label="Expected / status">
                          <span className={`status-pill${r.status === "Offer period" ? " status-pill--live" : " status-pill--watch"}`}>{r.status}</span>
                          <span className="data-final">{r.expected}</span>
                          <span className="data-source">{r.source}</span>
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="explorer-note">{DATA_CUTOFF_LONG} Values are as reported at announcement; completion values can differ. EV = enterprise value. Not investment advice.</p>
      </div>
    </div>
  );
}
