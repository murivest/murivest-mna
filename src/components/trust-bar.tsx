/** Trust bar: the four-word proof, stated once, above the fold. Static text:
 *  no counters, no animation, no icons. */

const ITEMS = [
  ["Senior-led", "The team that scopes the mandate runs the mandate."],
  ["NDA-first", "Confidentiality is agreed before substance moves."],
  ["Independent", "Fees follow the mandate, never the financing."],
  ["Cross-border execution", "One process across every jurisdiction the deal touches."],
] as const;

export default function TrustBar() {
  return (
    <section className="trust-bar" aria-labelledby="trust-title">
      <div className="container">
        <h2 className="visually-hidden" id="trust-title">
          How Murivest M&amp;A Co. Ltd works
        </h2>
        <ul className="trust-list">
          {ITEMS.map(([name, line]) => (
            <li key={name}>
              <span className="trust-name">{name}</span>
              <span className="trust-line">{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}