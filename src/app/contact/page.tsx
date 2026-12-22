/** Contact page: request a confidential board diagnostic. The validated form
 *  is a client component; the first-call section explains the NDA route. */
import type { Metadata } from "next";
import PageHero from "../../components/page-hero";
import { ContactFormSection } from "../../components/contact-form";
import { JsonLd } from "../../components/jsonld";
import { buildMetadata } from "../../lib/seo";
import { pageGraph } from "../../lib/schema";
import { LEGAL_NAME } from "../../lib/site";

export const metadata: Metadata = buildMetadata({
  path: "/contact",
  title: "Request a Confidential Board Diagnostic | Murivest M&A Co. Ltd",
  description:
    "A confidential diagnostic with a Murivest partner: where the clocks stand, which options remain open, what the next quarter should decide. NDA first. No documents required.",
});

const FIRST_CALL: Array<[string, string]> = [
  [
    "Who attends",
    "A partner of the firm, and the people the board chooses: a chair, a CEO, a CFO, a committee chair. No teams, no associates taking notes for later.",
  ],
  [
    "What is covered",
    "Thirty minutes: the situation in outline — sector, stage, the clock the board is facing — and whether the firm's process fits it. No pitch deck, no fee discussion before there is a mandate to discuss.",
  ],
  [
    "What is not covered",
    "Counterparties are not named in writing, documents are not exchanged, and nothing substantive moves before a mutual confidentiality agreement is signed.",
  ],
  [
    "What follows",
    "Either the conversation ends there, with nothing owed on either side — or the firm proposes a board diagnostic, with scope, timetable and fee in writing before work begins.",
  ],
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string }>;
}) {
  const sp = await searchParams;
  const nativeSent = sp?.sent === "1"; // no-JS fallback returns here

  const graph = pageGraph({
    path: "/contact",
    name: "Request a Confidential Board Diagnostic | Murivest M&A Co. Ltd",
    description:
      "A confidential diagnostic with a Murivest partner: where the clocks stand, which options remain open, what the next quarter should decide.",
    type: "ContactPage",
    trail: [["Contact", "/contact"]],
  });

  return (
    <>
      <JsonLd data={graph} />
      <PageHero
        kicker="Contact"
        title="Request a confidential board diagnostic."
        intro={`A working session with ${LEGAL_NAME}: where the clocks stand, which options remain open, and what the next quarter should decide. The form reaches a principal directly. NDA first; no documents required at this stage.`}
        img="/images/hero-engage.webp"
        alt="A quiet reception desk with a single lamp and a bound register"
        meta={["Reply within one business day", "A partner reads every note", "No documents required"]}
      />

      {nativeSent ? (
        <section className="section">
          <div className="container">
            <div className="form-banner" role="status">
              <strong>Enquiry received.</strong> Thank you. A principal reads every inbound note; expect a
              reply within one business day, with a proposed time for a first confidential call.
            </div>
          </div>
        </section>
      ) : null}

      <ContactFormSection />

      <section className="section section--tint" id="first-call">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> The first call
              </p>
              <h2 className="reveal">Thirty minutes, under NDA discipline from the first minute.</h2>
            </div>
          </div>
          <dl className="facts">
            {FIRST_CALL.map(([name, line]) => (
              <div className="fact" key={name}>
                <dt>{name}</dt>
                <dd>{line}</dd>
              </div>
            ))}
          </dl>
          <p className="monitor-note reveal">
            Prefer to arrive through counsel, auditors or a cross-border M&amp;A network? The conflict check
            and the confidentiality sequence run the same. The rules are published on the{" "}
            <a href="/confidentiality">confidentiality, conflicts and scope</a> page.
          </p>
        </div>
      </section>
    </>
  );
}
