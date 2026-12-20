/** Visible FAQ. The same items feed the FAQPage JSON-LD, so page text and
 *  schema never differ. Every answer stays in the DOM. */
import type { FaqItem } from "../content/home-faqs";

export default function Faq({
  items,
  id = "faq",
  title = "Questions boards ask first.",
}: {
  items: FaqItem[];
  id?: string;
  title?: string;
}) {
  return (
    <section className="section section--tint" id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="grid">
          <div className="col-main">
            <p className="sec-kicker sec-kicker--bronze reveal">
              <span aria-hidden="true">—</span> Questions and answers
            </p>
            <h2 className="reveal" id={`${id}-title`}>
              {title}
            </h2>
          </div>
          <div className="col-body">
            <div className="faq">
              {items.map((f) => (
                <div className="faq-item reveal" key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}