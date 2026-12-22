import type { Metadata } from "next";
import PageHero from "../../components/page-hero";
import CtaBand from "../../components/cta-band";
import { JsonLd } from "../../components/jsonld";
import { buildMetadata } from "../../lib/seo";
import { pageGraph } from "../../lib/schema";
import { CTA } from "../../lib/site";

export const metadata: Metadata = buildMetadata({
  path: "/why-murivest",
  title: "Why Murivest — Senior-Led M&A Execution | Murivest M&A Co. Ltd",
  description:
    "One senior team holds the process from diagnosis to completion: mandate-based fees, conflict-checked engagements, NDA-first confidentiality, and evidence of process — not promises of outcomes.",
});

const RISKS: Array<[string, string]> = [
  [
    "Process risk",
    "An improvised process is judged later — by regulators, by courts, by counterparties' counsel. The firm's process is documented as it runs: letter, calendar, logs, ledgers.",
  ],
  [
    "Leverage leakage",
    "Negotiating without process discipline gives price away. Tension is built in Position, spent in Negotiate, and never wasted on a counterparty the board has not chosen.",
  ],
  [
    "Sequencing failure",
    "Filings in the wrong order cost months and can cost the licence path. Consent sequencing is fixed before marketing, so the process never has to unwind.",
  ],
  [
    "Confidentiality leakage",
    "Premature knowledge moves staff, customers and competitors. Confidentiality is architecture here: tiers, named recipients, controlled channels — from the first call to completion.",
  ],
];

const CONTROL: Array<[string, string]> = [
  [
    "The board holds",
    "The decisions: mandate scope, who is approached, the counterparty, the price and terms, signing, completion. The gates are the board's; nothing passes them without a decision.",
  ],
  [
    "Murivest holds",
    "The process: the calendar, the record, the negotiation discipline, the regulatory sequencing, the confidentiality architecture — and the obligation to tell the board what it does not want to hear.",
  ],
];

const DISCIPLINES = [
  "Execution and negotiation",
  "Regulatory sequencing and clearance",
  "Valuation and structuring",
  "Completion and integration",
];

const FAQS = [
  {
    q: "What makes Murivest different from a larger investment bank?",
    a: "A senior team runs every mandate from start to finish. There is no handover to a junior team after the pitch, and the firm takes no financing fee. The trade-off is that the firm takes a limited number of mandates at a time.",
  },
  {
    q: "How do you handle conflicts of interest?",
    a: "The firm acts for one client on one side of a transaction. Conflicts are checked before the first substantive call and disclosed in writing before engagement. Where a conflict cannot be managed, the mandate is declined.",
  },
  {
    q: "Why don't you publish completed deal tombstones?",
    a: "Mandates are confidential and results belong to the client to announce. The firm publishes evidence of process instead: the process letter, calendar, logs, clearance ledger and completion record. Representative formats on the site are labelled illustrative.",
  },
  {
    q: "How is a mandate priced?",
    a: "Mandate-based: agreed scope, agreed fee, agreed timetable, in writing before work begins. The fee is an execution fee tied to the mandate, not to any financing or third-party product.",
  },
];

export default function WhyMurivestPage() {
  const graph = pageGraph({
    path: "/why-murivest",
    name: "Why Murivest — Senior-Led M&A Execution | Murivest M&A Co. Ltd",
    description:
      "One senior team holds the process from diagnosis to completion: mandate-based fees, conflict-checked engagements, NDA-first confidentiality, and evidence of process.",
    type: "AboutPage",
    trail: [["Why Murivest", "/why-murivest"]],
    faqs: FAQS,
  });

  return (
    <>
      <JsonLd data={graph} />
      <PageHero
        kicker="Why Murivest"
        title="A mandate, held properly."
        intro="Murivest M&A Co. Ltd is an independent M&A boutique. The firm manages control transactions — sell-side and buy-side M&A, buy-outs, divestitures and spin-offs, joint ventures, public-private partnerships — and the transaction support that surrounds them."
        img="/images/hero-firm.webp"
        alt="Executive boardroom with a long table and floor-to-ceiling windows"
        meta={["One client · one side", "No financing fees", "Partners stay to completion"]}
        ctas={[
          { label: "Request a confidential board diagnostic", href: CTA.href },
          { label: "See how a mandate runs", href: "/process", ghost: true },
        ]}
      />

      {/* The model */}
      <section className="section">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> The model
              </p>
              <h2 className="reveal">Senior-led. Mandate-based. Accountable.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                The partners who scope a mandate run it: one senior team from diagnosis to completion,
                working to a documented process the board can inspect. The firm acts for one client on
                one side of a transaction. Fees depend on execution, not on financing.
              </p>
              <p>
                Confidentiality is the default state. Conversations begin under NDA. Documents move
                after the NDA, on controlled channels, to people who need them. Conflicts are checked
                before the first substantive call and disclosed before engagement — and where the firm
                cannot act without conflict, it says so and declines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why now */}
      <section className="section section--tint">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> Why now
              </p>
              <h2 className="reveal">Boards call when a clock starts.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                A threshold stepping up. A licence condition landing. A succession date arriving. A
                counterparty moving first. Most mandates begin the same way: a deadline the board does
                not control, and a limited set of options that shrinks the longer the process runs
                without one.
              </p>
              <p>
                The earlier the process is held, the more of it the board controls. A diagnostic taken
                early costs a conversation; the same question taken late costs the option set.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Risk removed */}
      <section className="section">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> Risk removed
              </p>
              <h2 className="reveal">Four exposures the process takes off the table.</h2>
            </div>
          </div>
          <dl className="facts">
            {RISKS.map(([name, line]) => (
              <div className="fact" key={name}>
                <dt>{name}</dt>
                <dd>{line}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Control division */}
      <section className="section section--tint">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> Who holds what
              </p>
              <h2 className="reveal">The decisions and the process, kept apart on purpose.</h2>
            </div>
          </div>
          <dl className="facts">
            {CONTROL.map(([name, line]) => (
              <div className="fact" key={name}>
                <dt>{name}</dt>
                <dd>{line}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Evidence */}
      <section className="section">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> Evidence
              </p>
              <h2 className="reveal">Evidence of process, not promises of outcomes.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                The firm does not publish completed-deal claims, client names or figures. Mandates are
                confidential; results belong to the client to announce. What the firm can show before a
                mandate is the machinery: the process letter, the working calendar, the negotiation
                log, the clearance ledger, the completion record. Representative mandate formats on
                this site are marked illustrative; nothing else is implied.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section section--tint" id="leadership">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> Leadership
              </p>
              <h2 className="reveal">Senior-led, and accountable by name.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                Partner names, photographs and verified credentials are published on this page once
                confirmed — together with the mandate disciplines each partner carries. The firm does
                not publish placeholder people, and it does not invent biographies.
              </p>
              <p>Until publication, the disciplines the partner team covers are:</p>
              <ul className="tlist leadership-list">
                {DISCIPLINES.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p>
                Enquiries reach a partner directly — not a queue. Boards that prefer an introduction
                through counsel, auditors or a cross-border M&A network are welcome to arrive that way;
                the conflict check and the NDA run the same.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Referrals */}
      <section className="section">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> Referring firms
              </p>
              <h2 className="reveal">Referrals under the same discipline.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                Law firms, accounting firms and cross-border M&A networks introduce mandates to the
                firm under the same sequence they would demand for their own clients: conflict check
                first, NDA second, disclosure before engagement. Sources are acknowledged and never
                disclosed without consent. Where the referral carries a conflict, the referring firm
                hears it before the client does.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint" id="faq" aria-labelledby="why-faq-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Questions and answers
              </p>
              <h2 className="reveal" id="why-faq-title">Questions boards ask before they call.</h2>
            </div>
            <div className="col-body">
              <div className="faq">
                {FAQS.map((f) => (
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

      <CtaBand
        title="Meet a partner under NDA."
        body="A confidential diagnostic is a working session, not a pitch: where the clocks stand, which options remain open, and what the next quarter should decide."
      />
    </>
  );
}
