import type { Metadata } from "next";
import PageHero from "../../components/page-hero";
import { ProcessDetail } from "../../components/process";
import CtaBand from "../../components/cta-band";
import { buildMetadata } from "../../lib/seo";
import { CTA } from "../../lib/site";

export const metadata: Metadata = buildMetadata({
  path: "/process",
  title: "Process — How We Run a Mandate | Murivest M&A Co. Ltd",
  description:
    "Six steps, board-controlled: Diagnose, Position, Match, Negotiate, Clear, Close. Each with a decision gate, a deliverable and a record the board can inspect.",
});

export default function ProcessPage() {
  return (
    <>
      <PageHero
        kicker="Process"
        title="How we run a mandate."
        intro="Six steps, in order, each with an objective, an information set, a decision gate and a deliverable. The board makes every gate decision; the firm holds the process between them. The record — process letter, calendar, logs, ledgers — is written as the work happens, not reconstructed afterwards."
        img="/images/hero-approach.webp"
        alt="Two fountain pens and a signed agreement on a dark marble table"
        ctas={[{ label: "Request a confidential board diagnostic", href: CTA.href }]}
      />

      <section className="section">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> The discipline
              </p>
              <h2 className="reveal">Three rules hold the whole sequence.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                First, the regulatory dates are fixed before the commercial calendar: filings, consents
                and notifications are scheduled before marketing starts, so the process never has to
                unwind. Second, exclusivity is earned: counterparties get it only after the board has
                selected them, never before. Third, every step ends in a board decision — nothing
                advances on the firm's own momentum.
              </p>
              <p>
                The firm holds the process. The board holds the outcome. The steps below show where one
                ends and the other begins.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <ProcessDetail />
        </div>
      </section>

      <CtaBand
        title="Walk the process against your own clock."
        body="A confidential diagnostic maps the six steps onto the deadlines your board is facing: which gate decisions are live now, and what the next quarter should decide."
        primaryLabel={CTA.full}
        primaryHref={CTA.href}
      />
    </>
  );
}
