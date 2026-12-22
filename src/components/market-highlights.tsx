/** Editorial market snapshot used on the home page and insights hub:
 *  four headline stats, recent completed deals and largest IPOs. */
import Link from "next/link";
import {
  COMPLETED_DEALS,
  IPOS,
  MNA_STATS,
  IPO_STATS,
  DATA_AS_OF,
} from "../content/market-data";

const TOP_DEALS = [...COMPLETED_DEALS].sort((a, b) => b.value - a.value).slice(0, 4);
const TOP_IPOS = [...IPOS].slice(0, 4);

export default function MarketHighlights() {
  return (
    <div className="market-highlights">
      <div className="market-highlights-head">
        <div>
          <p className="sec-kicker sec-kicker--bronze">
            <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" />
            Market intelligence · 2026 year in review
          </p>
          <h2>Capital moved. Here is where.</h2>
        </div>
        <p className="market-highlights-intro">
          A running, sourced record of the deals that closed and the companies that listed. Built for
          boards that want the facts before the narrative. Data as of {DATA_AS_OF}.
        </p>
      </div>

      <div className="stat-grid">
        {[MNA_STATS[0], MNA_STATS[1], IPO_STATS[0], IPO_STATS[1]].map((s) => (
          <div className="stat-card" key={s.label}>
            <p className="stat-value">{s.value}</p>
            <p className="stat-label">{s.label}</p>
            <p className="stat-note">{s.note}</p>
          </div>
        ))}
      </div>

      <div className="snapshot-grid">
        <article className="snapshot-panel">
          <div className="snapshot-head">
            <p className="snapshot-kicker">Completed M&amp;A</p>
            <Link href="/market-intelligence#tracker" className="snapshot-link">
              Full tracker <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ol className="snapshot-list">
            {TOP_DEALS.map((d, i) => (
              <li key={d.id}>
                <span className="snapshot-rank">{String(i + 1).padStart(2, "0")}</span>
                <span className="snapshot-main">
                  <span className="snapshot-name">{d.acquirer} <span aria-hidden="true">/</span> {d.target}</span>
                  <span className="snapshot-sub">{d.sector} · Completed {d.completed}</span>
                </span>
                <span className="snapshot-value">{d.valueDisplay}</span>
              </li>
            ))}
          </ol>
        </article>

        <article className="snapshot-panel">
          <div className="snapshot-head">
            <p className="snapshot-kicker">Global IPO monitor</p>
            <Link href="/market-intelligence#ipo-monitor" className="snapshot-link">
              IPO tracker <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ol className="snapshot-list">
            {TOP_IPOS.map((p, i) => (
              <li key={p.id}>
                <span className="snapshot-rank">{String(i + 1).padStart(2, "0")}</span>
                <span className="snapshot-main">
                  <span className="snapshot-name">{p.company}</span>
                  <span className="snapshot-sub">{p.exchange} · {p.listingDate}</span>
                </span>
                <span className="snapshot-value">{p.proceedsDisplay}</span>
              </li>
            ))}
          </ol>
        </article>
      </div>

      <p className="market-highlights-foot">
        Public information compiled from company filings, exchange notices, EY, LSEG/Reuters and named
        press reports. Deal values are as reported. Not investment advice.{" "}
        <Link href="/market-intelligence">Explore the full intelligence hub →</Link>
      </p>
    </div>
  );
}
