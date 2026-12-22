import type { Metadata } from "next";
import PageHero from "../../components/page-hero";
import CtaBand from "../../components/cta-band";
import { JsonLd } from "../../components/jsonld";
import { buildMetadata } from "../../lib/seo";
import { pageGraph } from "../../lib/schema";
import { CTA_NDA } from "../../lib/site";
import Link from "next/link";

export const metadata: Metadata = buildMetadata({
  path: "/confidentiality",
  title: "Confidentiality, Conflicts and Scope | Murivest M&A Co. Ltd",
  description:
    "Nothing moves before the NDA. How Murivest holds confidentiality, checks and discloses conflicts, and defines scope: execution services, coordination with specialists, no legal, tax, audit or financing advice.",
});

const NDA_FIRST: Array<[string, string]> = [
  [
    "Before the first call",
    "Enquiries reach a partner directly. The first conversation covers the situation in outline — sector, stage, the clock the board is facing. No documents, and no counterparties named in writing.",
  ],
  [
    "The NDA",
    "Before substantive detail moves in either direction, a mutual confidentiality agreement is signed. Mutual means the firm's own information is protected as carefully as the client's.",
  ],
  [
    "Controlled channels",
    "Documents move on access-controlled channels, to named recipients, with versions tracked. Nothing substantive is sent through the enquiry form on this site.",
  ],
  [
    "Need to know",
    "Inside the firm, a mandate is visible to the team that runs it — nobody else. Referrers, specialists and counterparties see tiers of the record, never the file.",
  ],
];

const CONFLICTS: Array<[string, string]> = [
  [
    "One side only",
    "The firm acts for one client on one side of a transaction. It does not sit on both sides, and it does not run competing processes in the same sector at the same time.",
  ],
  [
    "No financing entanglement",
    "Murivest does not raise capital, place equity or invest. It takes no fee contingent on a financing party's product. The fee is an execution fee, agreed with the client, and it is not set by anyone who funds the transaction.",
  ],
  [
    "Check, disclose, decline",
    "Conflicts are checked before the first substantive call, disclosed in writing before engagement, and where a conflict cannot be managed, the mandate is declined.",
  ],
  [
    "Recent adjacency",
    "If the firm has acted nearby — sector, counterparty, licence — the board hears it before the mandate starts, not after. Adjacency is disclosed even where it is not a formal conflict.",
  ],
];

const SCOPE: Array<[string, string]> = [
  [
    "What the firm does",
    "M&A and transaction services: sell-side and buy-side execution, buy-outs, divestitures and spin-offs, joint ventures, public-private partnerships, transaction support.",
  ],
  [
    "What the firm does not do",
    "No legal advice, no tax advice, no audit, no financing advice. The firm does not raise capital, place equity or invest, and it does not promise regulatory outcomes or deal results.",
  ],
  [
    "Coordination with specialists",
    "The firm works alongside counsel, auditors, tax and financing specialists — it holds the process, not the professions. Their advice is theirs; the record shows whose signature covers what.",
  ],
  [
    "Fees and scope in writing",
    "Mandate-based: agreed scope, agreed fee, agreed timetable, in writing before work begins. Scope changes are written down when they happen, not discovered at invoicing.",
  ],
];

export default function ConfidentialityPage() {
  const graph = pageGraph({
    path: "/confidentiality",
    name: "Confidentiality, Conflicts and Scope | Murivest M&A Co. Ltd",
    description:
      "Nothing moves before the NDA. How Murivest holds confidentiality, checks and discloses conflicts, and defines scope.",
    type: "WebPage",
    trail: [["Confidentiality, conflicts and scope", "/confidentiality"]],
  });

  return (
    <>
      <JsonLd data={graph} />
      <PageHero
        kicker="Confidentiality, conflicts and scope"
        title="Nothing moves before the NDA."
        intro="The three disciplines below are the terms on which the firm works. They are stated plainly because boards should not have to infer them — and because a firm that holds other people's confidential information should be willing to publish its own rules."
        img="/images/mid-term-sheets.webp"
        alt="Stacked term sheets with a bronze paperweight on a dark desk"
        meta={["Mutual NDA first", "One side only", "Conflicts disclosed in writing"]}
        ctas={[{ label: "Speak with a partner under NDA", href: CTA_NDA.href }]}
      />

      <section className="section">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> NDA-first
              </p>
              <h2 className="reveal">Confidentiality is architecture, not a clause.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                Most confidentiality failures are process failures: a document sent too early, a list
                shared too widely, a conversation held in the wrong room. The firm's answer is a
                sequence — outline first, NDA second, documents third, tiers thereafter — and the
                sequence is not waived for speed.
              </p>
            </div>
          </div>
          <dl className="facts">
            {NDA_FIRST.map(([name, line]) => (
              <div className="fact" key={name}>
                <dt>{name}</dt>
                <dd>{line}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> Conflicts
              </p>
              <h2 className="reveal">Conflict-free execution, defined and enforced.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                Conflict-free is not a slogan; it is a business model. The firm sells one thing —
                execution of the mandate — and takes nothing from any party that funds, insures or
                advises the other side of it. That is what keeps the negotiation record honest and the
                fee independent.
              </p>
            </div>
          </div>
          <dl className="facts">
            {CONFLICTS.map(([name, line]) => (
              <div className="fact" key={name}>
                <dt>{name}</dt>
                <dd>{line}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> Scope
              </p>
              <h2 className="reveal">Execution, coordination, and the lines between.</h2>
            </div>
          </div>
          <dl className="facts">
            {SCOPE.map(([name, line]) => (
              <div className="fact" key={name}>
                <dt>{name}</dt>
                <dd>{line}</dd>
              </div>
            ))}
          </dl>
          <p className="monitor-note reveal">
            Data handling — what the enquiry form collects, how long it is kept, and what is never sent
            through it — is set out in the privacy notice on the{" "}
            <Link href="/legal#privacy">legal, privacy and terms</Link> page.
          </p>
        </div>
      </section>

      <CtaBand
        title="Speak with a partner under NDA."
        body="The first conversation covers the situation in outline: sector, stage, the clock the board is facing. The NDA follows before anything substantive moves."
        primaryLabel="Speak with a partner under NDA"
        primaryHref={CTA_NDA.href}
        secondary={false}
      />
    </>
  );
}
