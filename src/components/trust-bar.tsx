/** Trust bar: the four-word proof, stated once, above the fold. Static text:
 *  no counters, no animation, no icons. */

const ITEMS = [
  ["Senior-led", "The partners who scope the mandate run it, start to finish."],
  ["NDA-first", "Confidentiality is agreed before substance moves."],
  ["Independent", "Fees follow the mandate, never the financing."],
  ["Cross-border", "One process across every jurisdiction the deal touches."],
] as const;

export default function TrustBar() {
  return (
    <section className="trust-bar" aria-labelledby="trust-title">
      <div className="container">
        <h2 className="visually-hidden" id="trust-title">
          How Murivest M&amp;A Co. Ltd works
        </h2>
        <ul className="trust-list">
          {ITEMS.map(([name, line], i) => (
            <li key={name}>
              <span className="trust-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className="trust-name">{name}</span>
              <span className="trust-line">{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
