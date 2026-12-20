/** Capital Threshold Monitor chart: the phased minimum core capital path for
 *  banks and mortgage finance companies in Kenya (Business Laws (Amendment)
 *  Act, 2024). Inline SVG: navy bars, bronze current step, sand gridlines.
 *  Six-token palette only; no gradients. A visually hidden table carries the
 *  same figures for screen readers and crawlers. */

const DATA = [
  { year: "2024", value: 1.0, label: "1.0", note: "base", current: false },
  { year: "2025", value: 3.0, label: "3.0", note: "passed", current: false },
  { year: "2026", value: 5.0, label: "5.0", note: "current step", current: true },
  { year: "2027", value: 6.0, label: "6.0", note: "statutory*", current: false },
  { year: "2028", value: 8.0, label: "8.0", note: "", current: false },
  { year: "2029", value: 10.0, label: "10.0", note: "banks + MFCs", current: false },
];

const X0 = 64;
const Y0 = 284; // baseline
const UNIT = 24; // px per KES billion
const BAR_W = 62;
const GAP = 40;

const TITLE = "Minimum core capital path, banks and mortgage finance companies, Kenya";
const ARIA =
  "Bar chart of the phased minimum core capital requirement for banks and mortgage finance companies in Kenya: 1.0 billion shillings as the long-standing base, 3.0 billion by end-2025, 5.0 billion by end-2026, 6.0 billion by end-2027, 8.0 billion by end-2028 and 10.0 billion by 31 December 2029.";

export default function CapitalChart({ compact = false }: { compact?: boolean }) {
  const grid = [0, 2, 4, 6, 8, 10];
  return (
    <figure className="cap-chart">
      <svg
        viewBox="0 0 720 330"
        role="img"
        aria-labelledby="cap-chart-title cap-chart-desc"
        className="cap-chart-svg"
        focusable="false"
      >
        <title id="cap-chart-title">{TITLE}</title>
        <desc id="cap-chart-desc">{ARIA}</desc>
        {/* gridlines + axis labels */}
        {grid.map((v) => {
          const y = Y0 - v * UNIT;
          return (
            <g key={v}>
              <line x1={X0 - 8} x2={690} y1={y} y2={y} stroke="var(--sand)" strokeWidth="1" />
              <text x={X0 - 14} y={y + 4} textAnchor="end" className="cap-axis">
                {v}
              </text>
            </g>
          );
        })}
        {/* bars */}
        {DATA.map((d, i) => {
          const x = X0 + i * (BAR_W + GAP);
          const h = d.value * UNIT;
          const y = Y0 - h;
          return (
            <g key={d.year}>
              <rect
                x={x}
                y={y}
                width={BAR_W}
                height={h}
                fill={d.current ? "var(--bronze)" : "var(--navy)"}
              />
              <text x={x + BAR_W / 2} y={y - 10} textAnchor="middle" className="cap-value">
                {d.label}
              </text>
              <text x={x + BAR_W / 2} y={Y0 + 22} textAnchor="middle" className="cap-axis cap-axis--year">
                {d.year}
              </text>
              {!compact && d.note ? (
                <text x={x + BAR_W / 2} y={Y0 + 42} textAnchor="middle" className="cap-note">
                  {d.note}
                </text>
              ) : null}
            </g>
          );
        })}
        {/* baseline */}
        <line x1={X0 - 8} x2={690} y1={Y0} y2={Y0} stroke="var(--navy)" strokeWidth="1.5" />
        {!compact ? (
          <text x={X0 - 44} y={64} textAnchor="end" className="cap-axis">
            KES bn
          </text>
        ) : null}
      </svg>

      <table className="visually-hidden">
        <caption>{TITLE}, KES billion</caption>
        <thead>
          <tr>
            <th scope="col">Year</th>
            <th scope="col">Minimum core capital, KES billion</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {DATA.map((d) => (
            <tr key={d.year}>
              <th scope="row">{d.year}</th>
              <td>{d.label}</td>
              <td>{d.note || "scheduled"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {!compact ? (
        <figcaption className="cap-chart-cap">
          Minimum core capital, banks and mortgage finance companies, Kenya: the phased path enacted
          through the Business Laws (Amendment) Act, 2024. *The Second Schedule sets KES 6 billion by
          end-2027; draft prudential guidelines propose KES 7 billion, to be reconciled. Sources: Second
          Schedule to the Banking Act, as amended in 2024; Central Bank of Kenya prudential framework.
          Figures reviewed December 2026.
        </figcaption>
      ) : null}
    </figure>
  );
}