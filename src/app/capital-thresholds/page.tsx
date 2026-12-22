import type { Metadata } from "next";
import PageHero from "../../components/page-hero";
import CapitalChart from "../../components/capital-chart";
import CtaBand from "../../components/cta-band";
import { JsonLd } from "../../components/jsonld";
import { buildMetadata } from "../../lib/seo";
import { pageGraph } from "../../lib/schema";
import { CTA } from "../../lib/site";

export const metadata: Metadata = buildMetadata({
  path: "/capital-thresholds",
  title: "Capital Threshold Monitor | Murivest M&A Co. Ltd",
  description:
    "A quarterly read on capital thresholds, notification windows and regulatory sequencing for licensed institutions — including Kenya's phased bank capital path — delivered as a board pack.",
});

const TRACKED: Array<[string, string]> = [
  [
    "Threshold schedules",
    "Published minimum capital paths for each licence class, monitored step by step, with the dates fixed and the arithmetic made explicit.",
  ],
  [
    "Notification windows",
    "Advance notification and consent timelines for acquisitions, mergers and transfers of regulated business — the dates that decide when marketing must stop and filings must start.",
  ],
  [
    "Consent sequencing",
    "Which filing, consent or approval must land before signing, before marketing, before closing — and what stands still while it is pending.",
  ],
  [
    "Forced options",
    "What each deadline does to the option set: raise, combine, divest, restructure, or shrink to fit. The earlier the clock is read, the more options survive.",
  ],
];

const RESPONSES: Array<[string, string]> = [
  [
    "Raise",
    "New equity from existing owners — fastest where shareholders are aligned, slowest where control is contested. The raise is sequenced inside the transaction calendar, not beside it.",
  ],
  [
    "Combine",
    "A pre-emptive combination meets the threshold with scale: two balance sheets, one licence path, one notification calendar. The combination is negotiated before the deadline forces it.",
  ],
  [
    "Divest",
    "Non-core units sold to fund the core — the divestiture is sequenced inside the capital response, with its own buyer process and its own confidentiality discipline.",
  ],
  [
    "Shrink to fit",
    "Where neither capital nor combination is available, the licence class itself may change. A managed descent, decided by the board before the regulator decides it.",
  ],
];

const RUNNING: Array<[string, string]> = [
  [
    "Quarterly",
    "A quarterly read: where each relevant clock stands, what changed in the period, and what the next quarter forces.",
  ],
  [
    "Board pack",
    "Written for the board pack: two pages, one chart, one decision list. No appendices the board will not read.",
  ],
  [
    "Sequencing memo",
    "When a deadline moves, a sequencing memo: the order of filings, the notification calendar, and the option set the deadline leaves open.",
  ],
  [
    "Confidential",
    "The monitor is shared under NDA with boards and their advisers. Nothing in it is a client record, and nothing in it names a client.",
  ],
];

const FAQS = [
  {
    q: "What is the Capital Threshold Monitor?",
    a: "It is a quarterly board pack on minimum capital schedules, notification windows and consent sequencing for licensed institutions. It covers banks, mortgage finance companies, microfinance institutions, insurers and pension schemes.",
  },
  {
    q: "Why do capital thresholds matter to a transaction?",
    a: "A minimum capital deadline can force a board to raise equity, combine with another institution, divest assets or change licence class. The earlier the board reads the threshold, the more options remain available.",
  },
  {
    q: "Is the monitor legal or regulatory advice?",
    a: "No. It summarises public regulatory schedules for information. Thresholds can change and official publication can lag enactment. Confirm current requirements with counsel and the relevant regulator before acting.",
  },
];

export default function CapitalThresholdsPage() {
  const graph = pageGraph({
    path: "/capital-thresholds",
    name: "Capital Threshold Monitor | Murivest M&A Co. Ltd",
    description:
      "A quarterly read on capital thresholds, notification windows and regulatory sequencing for licensed institutions, including Kenya's phased bank capital path.",
    type: "WebPage",
    trail: [["Capital Threshold Monitor", "/capital-thresholds"]],
    faqs: FAQS,
  });

  return (
    <>
      <JsonLd data={graph} />
      <PageHero
        kicker="Signature asset"
        title="The Capital Threshold Monitor."
        intro="A standing read on the clocks that decide balance-sheet strategy for licensed institutions: minimum capital schedules, notification windows, consent sequencing — and the options each deadline forces. Delivered quarterly as a board pack."
        img="/images/hero-research.webp"
        alt="Bound research papers beside a fountain pen on a dark library table"
        meta={["Quarterly board pack", "Two pages · one chart · one decision list", "Shared under NDA"]}
        ctas={[
          { label: "Request a confidential board diagnostic", href: CTA.href },
          { label: "See the M&A tracker", href: "/market-intelligence", ghost: true },
        ]}
      />

      {/* What the monitor tracks */}
      <section className="section">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> What the monitor tracks
              </p>
              <h2 className="reveal">Four clocks, read together.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                A threshold is never just a number. It arrives with a notification window, a consent
                sequence and a shrinking option set. The monitor reads all four, licence class by
                licence class, and writes the result the way a board reads: what is fixed, what is
                moving, what must be decided.
              </p>
            </div>
          </div>
          <dl className="facts">
            {TRACKED.map(([name, line]) => (
              <div className="fact" key={name}>
                <dt>{name}</dt>
                <dd>{line}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* On the clock now */}
      <section className="section section--tint" id="on-the-clock">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> On the clock now
              </p>
              <h2 className="reveal">The phased bank capital path in Kenya.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                The clearest current example of a threshold that changes strategy: the phased minimum
                core capital path for banks and mortgage finance companies in Kenya, enacted through the
                Business Laws (Amendment) Act, 2024. Institutions that start late inherit the thinnest
                option set; institutions that move early choose between raising, combining or divesting
                on their own terms.
              </p>
              <p>
                This is the kind of schedule the monitor exists for: public, dated, and consequential
                for every licence holder it covers.
              </p>
            </div>
          </div>

          <div className="monitor-table-wrap reveal">
            <div className="table-scroll">
              <table className="monitor-table">
                <caption className="visually-hidden">
                  Phased minimum core capital requirements for banks and mortgage finance companies in Kenya
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Step</th>
                    <th scope="col">Minimum core capital</th>
                    <th scope="col">Deadline</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Base</th>
                    <td>KES 1.0 billion</td>
                    <td>Long-standing requirement</td>
                    <td>Superseded</td>
                  </tr>
                  <tr>
                    <th scope="row">Step 1</th>
                    <td>KES 3.0 billion</td>
                    <td>By end-2025</td>
                    <td>Passed</td>
                  </tr>
                  <tr>
                    <th scope="row">Step 2</th>
                    <td>KES 5.0 billion</td>
                    <td>By end-2026</td>
                    <td>Current step</td>
                  </tr>
                  <tr>
                    <th scope="row">Step 3</th>
                    <td>KES 6.0 billion</td>
                    <td>By end-2027</td>
                    <td>Enacted*</td>
                  </tr>
                  <tr>
                    <th scope="row">Step 4</th>
                    <td>KES 8.0 billion</td>
                    <td>By end-2028</td>
                    <td>Enacted</td>
                  </tr>
                  <tr>
                    <th scope="row">Final</th>
                    <td>KES 10.0 billion</td>
                    <td>By 31 December 2029</td>
                    <td>Banks and mortgage finance companies</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <CapitalChart />
          </div>
        </div>
      </section>

      {/* What a shortfall forces */}
      <section className="section">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> What a shortfall forces
              </p>
              <h2 className="reveal">Four responses, in the order they should be priced.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                A shortfall is a strategy question with a date on it. The four responses below are not
                ranked by preference — they are ranked by how early each one must start to remain
                available. Under the current prudential framework, acquisitions, mergers and transfers
                of banking business carry advance notification duties and post-merger supervision, and
                weakly capitalised institutions face restoration plans, dividend restrictions and short
                recapitalisation windows. The sequencing memo fixes those dates first.
              </p>
            </div>
          </div>
          <dl className="facts">
            {RESPONSES.map(([name, line]) => (
              <div className="fact" key={name}>
                <dt>{name}</dt>
                <dd>{line}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* How the monitor runs */}
      <section className="section">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> How the monitor runs
              </p>
              <h2 className="reveal">Quarterly, board-ready, under NDA.</h2>
            </div>
          </div>
          <dl className="facts">
            {RUNNING.map(([name, line]) => (
              <div className="fact" key={name}>
                <dt>{name}</dt>
                <dd>{line}</dd>
              </div>
            ))}
          </dl>
          <p className="monitor-note reveal">
            Also tracked: deposit-taking microfinance institutions, non-withdrawable deposit-taking
            SACCOs, insurers and pension schemes. For each class, the current published schedule is
            confirmed with counsel at the start of the mandate — thresholds change, and official
            publication can lag enactment.
          </p>
          <p className="monitor-disclaimer reveal" role="note">
            This page is information, not regulatory advice, and it promises no regulatory outcome.
            Confirm current requirements with counsel and the regulator before acting on any figure.
          </p>
        </div>
      </section>

      <section className="section section--tint" id="faq" aria-labelledby="monitor-faq-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Questions and answers
              </p>
              <h2 className="reveal" id="monitor-faq-title">Questions boards ask about the Monitor.</h2>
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
        title="Put the monitor in front of your board."
        body="A confidential diagnostic walks the board through the clocks that apply to its licence class, the deadlines already running, and the options each one leaves open."
      />
    </>
  );
}
