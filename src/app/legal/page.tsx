import type { Metadata } from "next";
import PageHero from "../../components/page-hero";
import { JsonLd } from "../../components/jsonld";
import { buildMetadata } from "../../lib/seo";
import { pageGraph } from "../../lib/schema";
import { LEGAL_NAME } from "../../lib/site";
import Link from "next/link";

export const metadata: Metadata = buildMetadata({
  path: "/legal",
  title: "Legal, Privacy and Terms | Murivest M&A Co. Ltd",
  description:
    "Confidentiality and NDA-first process, conflict policy and disclosure, scope of services, privacy and cookies, regulatory disclaimer and limitation of liability.",
});

export default function LegalPage() {
  const graph = pageGraph({
    path: "/legal",
    name: "Legal, Privacy and Terms | Murivest M&A Co. Ltd",
    description:
      "Confidentiality and NDA-first process, conflict policy and disclosure, scope of services, privacy and cookies, regulatory disclaimer and limitation of liability.",
    type: "WebPage",
    trail: [["Legal, privacy and terms", "/legal"]],
  });

  return (
    <>
      <JsonLd data={graph} />
      <PageHero
        kicker="Legal, privacy and terms"
        title="The rules the firm works by, stated in full."
        intro="This page covers confidentiality, conflicts, scope, data handling and the limits of what the firm promises. It is written to be read by a board member in a few minutes — the same standard the firm applies to everything else it publishes."
        img="/images/hero-legal.webp"
        alt="Bound documents and two fountain pens on a dark marble table"
        meta={["Last reviewed December 2026", "NDA-first process", "No advertising cookies"]}
      />

      <section className="section">
        <div className="container">
          <nav aria-label="On this page" className="legal-toc reveal">
            <p className="label">On this page</p>
            <ul>
              <li><a href="#confidentiality">Confidentiality and NDA-first process</a></li>
              <li><a href="#conflicts">Conflict policy and disclosure</a></li>
              <li><a href="#scope">Scope of services</a></li>
              <li><a href="#privacy">Privacy, cookies and data handling</a></li>
              <li><a href="#contact-route">Contact route for confidential enquiries</a></li>
              <li><a href="#disclaimer">Regulatory disclaimer</a></li>
              <li><a href="#liability">Limitation of liability and terms of use</a></li>
            </ul>
          </nav>
        </div>
      </section>

      <div className="legal-blocks">
        <section className="legal-block" id="confidentiality">
          <div className="container">
            <h2 className="legal-head">Confidentiality and NDA-first process</h2>
            <div className="legal-text">
              <p>
                {LEGAL_NAME} treats every enquiry, conversation and document as confidential by
                default. The working sequence is fixed: an enquiry reaches a partner directly; the
                first conversation covers the situation in outline; a mutual confidentiality agreement
                is signed before substantive detail moves in either direction; documents travel on
                access-controlled channels to named recipients thereafter.
              </p>
              <p>
                The enquiry form on the contact page is for first contact only. Transaction documents,
                financial records and counterparty names must not be sent through it; those are
                exchanged under a signed confidentiality agreement on controlled channels after the
                first conversation. Nothing submitted through the form is shared outside the firm.
              </p>
              <p>
                The fuller statement of how confidentiality is run inside mandates — tiers of the
                record, need-to-know inside the firm, controlled channels — is on the{" "}
                <Link href="/confidentiality">confidentiality, conflicts and scope</Link> page.
              </p>
            </div>
          </div>
        </section>

        <section className="legal-block" id="conflicts">
          <div className="container">
            <h2 className="legal-head">Conflict policy and disclosure</h2>
            <div className="legal-text">
              <p>
                The firm acts for one client on one side of a transaction. It does not act on both
                sides, and it does not run competing processes in the same sector at the same time.
              </p>
              <p>
                The firm does not raise capital, does not place equity and does not invest. It takes
                no fee contingent on any financing party&rsquo;s product, and no fee is set by anyone
                who funds a transaction. This is what keeps an execution fee an execution fee.
              </p>
              <p>
                Conflicts are checked before the first substantive conversation. Where an adjacency or
                conflict exists — sector, counterparty, licence — it is disclosed in writing before
                engagement. Where a conflict cannot be managed, the mandate is declined. Disclosure
                happens before work begins, never after.
              </p>
            </div>
          </div>
        </section>

        <section className="legal-block" id="scope">
          <div className="container">
            <h2 className="legal-head">Scope of services</h2>
            <div className="legal-text">
              <p>
                The firm provides M&A and transaction services: sell-side and buy-side execution,
                buy-outs, divestitures and spin-offs, joint ventures, public-private partnerships, and
                transaction support. Mandates run on an agreed scope, fee and timetable, recorded in
                writing before work begins.
              </p>
              <p>
                The firm does not give legal, tax, audit or financing advice. It coordinates with
                legal, audit, tax and financing specialists and holds the process between their
                workstreams; their advice is theirs, and the record shows whose signature covers what.
                Nothing on this site is a promise of a regulatory outcome, a deal result, or a
                valuation.
              </p>
            </div>
          </div>
        </section>

        <section className="legal-block" id="privacy">
          <div className="container">
            <h2 className="legal-head">Privacy, cookies and data handling</h2>
            <div className="legal-text">
              <p>
                The contact form collects the details a first conversation needs: identity and role,
                organisation, contact details, the type and sector of the situation described, and the
                description the sender chooses to give. Optional fields — indicative transaction size
                and timetable — may be left blank. Submissions reach the firm&rsquo;s principals
                directly and are used only to respond to the enquiry.
              </p>
              <p>
                Enquiry details are retained no longer than the conversation requires, are not sold,
                shared or added to mailing lists, and are not used for any purpose other than
                responding. Senders may ask what is held about them, ask for it to be corrected, or
                ask for it to be deleted, by writing through the contact route below.
              </p>
              <p>
                This site sets no advertising cookies and runs no third-party advertising or profiling.
                Storage is limited to what is strictly necessary for the site to function during a
                visit. No file uploads are accepted through the site.
              </p>
            </div>
          </div>
        </section>

        <section className="legal-block" id="contact-route">
          <div className="container">
            <h2 className="legal-head">Contact route for confidential enquiries</h2>
            <div className="legal-text">
              <p>
                Confidential enquiries go through the{" "}
                <Link href="/contact">contact page</Link>, where they reach a partner directly. A
                principal reads every inbound note and replies within one business day, with a proposed
                time for a first confidential call. The first call needs no documents.
              </p>
              <p>
                Boards that prefer to arrive through counsel, auditors, tax advisers or a cross-border
                M&A network may do so; the conflict check and the confidentiality sequence run the same
                whichever door is used.
              </p>
            </div>
          </div>
        </section>

        <section className="legal-block" id="disclaimer">
          <div className="container">
            <h2 className="legal-head">Regulatory disclaimer</h2>
            <div className="legal-text">
              <p>
                Nothing on this site is legal, tax, audit, accounting, financing or regulatory advice,
                and nothing on it is an offer, a solicitation or a recommendation to buy or sell any
                security or business. Material on the Capital Threshold Monitor page summarises public
                regulatory schedules for information; thresholds change and publication can lag
                enactment. Confirm current requirements with counsel and the relevant regulator before
                acting on any figure, and do not treat any page here as a promise of a regulatory
                outcome or a deal result.
              </p>
              <p>
                Representative mandate formats and any illustrative scenarios are marked as such. They
                describe situations, not completed transactions, and they name no clients, figures or
                dates.
              </p>
            </div>
          </div>
        </section>

        <section className="legal-block" id="liability">
          <div className="container">
            <h2 className="legal-head">Limitation of liability and terms of use</h2>
            <div className="legal-text">
              <p>
                This site is provided for information. {LEGAL_NAME} accepts no liability for decisions
                taken or omitted in reliance on its contents; engagement terms, not this site, govern
                the relationship between the firm and its clients.
              </p>
              <p>
                The site&rsquo;s text, structure and research notes are the property of the firm and
                may not be reproduced without attribution. Quotation for the purposes of board papers
                or internal review, with attribution, is welcome. Links to the site are welcome; links
                that suggest endorsement or affiliation are not.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="section section--tint">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> The next confidential step
              </p>
              <h2 className="reveal">Questions about these rules are welcome.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                A board that is about to trust a firm with its most sensitive information is entitled
                to interrogate these pages first. The contact page reaches a partner directly, and the
                first conversation covers the rules as well as the situation.
              </p>
              <p className="process-more reveal">
                <Link href="/contact">Request a confidential board diagnostic →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
