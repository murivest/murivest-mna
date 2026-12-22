import type { Metadata } from "next";
import PageHero from "../../components/page-hero";
import CtaBand from "../../components/cta-band";
import { JsonLd } from "../../components/jsonld";
import { buildMetadata } from "../../lib/seo";
import { pageGraph } from "../../lib/schema";
import { CTA, IMG_DIMS } from "../../lib/site";

export const metadata: Metadata = buildMetadata({
  path: "/sectors",
  title: "Sectors — Regulated-Sector M&A | Murivest M&A Co. Ltd",
  description:
    "M&A execution in six sectors: financial services, insurance, healthcare, logistics and distribution, agribusiness, and technology and ICT — with the licence, capital and continuity questions each one forces.",
});

interface Sector {
  num: string;
  name: string;
  img: string;
  alt: string;
  profile: string;
  transactions: string;
  considerations: string;
  ownership: string;
  regulatory: string;
  marker: string;
}

const SECTORS: Sector[] = [
  {
    num: "01",
    name: "Financial services",
    img: "/images/sector-financial.webp",
    alt: "Marble banking hall with tall columns and brass counters",
    marker: "Licence and capital",
    profile:
      "Banks, mortgage finance companies, microfinance institutions and deposit-taking co-operatives operating under licensing, supervision and minimum capital requirements.",
    transactions:
      "Whole-institution sale; pre-emptive combination; control acquisition; capital-threshold response; portfolio and book transfers.",
    considerations:
      "Licence transfer conditions, depositor protection, supervisory engagement, and fit-and-proper review of incoming owners.",
    ownership:
      "Thresholds decide structure: the balance sheet that cannot meet the requirement alone may meet it combined. The combination is negotiated before the deadline, not after it.",
    regulatory:
      "Minimum core capital steps; advance notification of acquisitions, mergers and transfers; post-merger supervision. The current schedules are tracked in the Capital Threshold Monitor.",
  },
  {
    num: "02",
    name: "Insurance",
    img: "/images/sector-insurance.webp",
    alt: "Actuarial printouts and a magnifying glass on a dark desk",
    marker: "Policyholder continuity",
    profile:
      "Life and general carriers, reinsurers, brokers and intermediaries operating under paid-up capital and solvency supervision.",
    transactions:
      "Carrier and portfolio acquisition; broker consolidation; run-off sale; distribution joint ventures.",
    considerations:
      "Consent to a change of control; policyholder continuity; reserves and solvency position; the assignability of distribution contracts.",
    ownership:
      "Integration is portfolio-level: systems, reserving and claims cultures carry the value, and the transition plan is part of the price.",
    regulatory:
      "The regulator's consent precedes completion; transition and continuity plans are supervised. Sequencing is agreed with counsel before marketing begins.",
  },
  {
    num: "03",
    name: "Healthcare",
    img: "/images/sector-healthcare.webp",
    alt: "Hospital corridor in soft light with a gurney parked to one side",
    marker: "Continuity of care",
    profile:
      "Hospitals, clinic groups, diagnostics and health platforms where professional licences and accreditation sit with the institution.",
    transactions:
      "Group sale; facility acquisition; partnership and joint venture; management transition.",
    considerations:
      "Licences and accreditations; clinical staff continuity; referral relationships; payer and funder contracts.",
    ownership:
      "Continuity is the asset: the transaction must be invisible to patients and funders, and the staff conversation is a workstream of its own.",
    regulatory:
      "Licence and accreditation transfers are sequenced with completion; patient records and data move under confidentiality obligations.",
  },
  {
    num: "04",
    name: "Logistics and distribution",
    img: "/images/mid-industry.webp",
    alt: "Warehouse aisles with racked pallets receding into depth",
    marker: "Contracts and network",
    profile:
      "Freight, warehousing, last-mile and distribution networks where value sits in contracts, routes and facilities.",
    transactions:
      "Trade sale; network bolt-on; cross-border distribution joint venture; fleet and asset carve-outs.",
    considerations:
      "Customer contract assignability; fleet title and liens; warehouse leases; cross-border movement permissions.",
    ownership:
      "The network is the deal: continuity of service decides the price, and the handover plan is negotiated as part of it.",
    regulatory:
      "Transport licences and cross-border permits follow the asset; clearance is sequenced with the network handover, not left to completion day.",
  },
  {
    num: "05",
    name: "Agribusiness",
    img: "/images/sector-agribusiness.webp",
    alt: "Grain silos and field rows at golden hour",
    marker: "Land and seasons",
    profile:
      "Producers, processors and exporters where land, seasonal working capital and supply contracts define the balance sheet.",
    transactions:
      "Estate and outgrower acquisition; processing consolidation; export joint venture; succession sale.",
    considerations:
      "Land title and tenure; seasonal cash cycles; supply contracts; labour and community relationships.",
    ownership:
      "Ownership answers must hold through a season, not just a signing: planting, harvest and payment cycles set the timetable.",
    regulatory:
      "Land, export and processing consents are sequenced against the calendar the crop dictates — a clock the board can plan around but not move.",
  },
  {
    num: "06",
    name: "Technology and ICT",
    img: "/images/sector-technology.webp",
    alt: "Server aisle with status lights receding into depth",
    marker: "IP, data and change of control",
    profile:
      "Software, platforms, telecommunications and IT services where IP, data and licences decide what is actually owned.",
    transactions:
      "Platform acquisition; talent-and-IP acquisition; telecommunications infrastructure joint venture; exit preparation.",
    considerations:
      "IP assignment chain; open-source exposure; data protection; key-person dependence; change-of-control clauses in customer contracts.",
    ownership:
      "Diligence decides whether the asset is owned or borrowed; the cap table decides who can sell; both decide the price before the first call.",
    regulatory:
      "Telecommunications and data licences, sector screening and data-transfer rules are sequenced before signing — not discovered at clearance.",
  },
];

const LENSES: Array<[string, string, string]> = [
  [
    "01",
    "The licence",
    "Who must consent before ownership changes, and what does the regulator need to see about the new owner? Licence transfer is often the longest clock in the file.",
  ],
  [
    "02",
    "The capital",
    "What minimum capital or solvency requirement applies after closing, and who funds the gap? A threshold can turn a transaction from optional to urgent.",
  ],
  [
    "03",
    "The continuity",
    "Which customers, patients, policyholders or suppliers must see no disruption? The value of a regulated business is often its permission to keep operating.",
  ],
];

const FAQS = [
  {
    q: "Why does Murivest focus on regulated sectors?",
    a: "Because in regulated sectors the transaction timetable is set by licences, capital requirements and regulatory consents rather than by the parties alone. That is where a disciplined process makes the greatest difference.",
  },
  {
    q: "Does the firm work outside these six sectors?",
    a: "The six sectors are the core of the practice. The firm may act on a transaction in an adjacent sector where the same disciplines — regulatory sequencing, confidentiality and senior execution — decide the outcome.",
  },
  {
    q: "How do you handle a sector where a licence cannot be transferred?",
    a: "The board may need a share sale, a new licence application, a joint venture or a managed transition instead. The structure follows the licence rules, not the other way round.",
  },
];

export default function SectorsPage() {
  const graph = pageGraph({
    path: "/sectors",
    name: "Sectors — Regulated-Sector M&A | Murivest M&A Co. Ltd",
    description:
      "M&A execution in six regulated sectors, with the licence, capital and continuity questions each one forces.",
    type: "WebPage",
    trail: [["Sectors", "/sectors"]],
    faqs: FAQS,
  });

  return (
    <>
      <JsonLd data={graph} />
      <PageHero
        kicker="Sectors"
        title="Six sectors where ownership changes are supervised."
        intro="The firm works where transactions touch a licence, a capital requirement or a continuity obligation. Each sector below carries its own transaction types, its own considerations, and its own regulatory sequence."
        img="/images/hero-sectors.webp"
        alt="Container port at dawn, cranes and stacked containers in geometric rows"
        meta={["Financial services", "Insurance", "Healthcare", "Logistics", "Agribusiness", "Technology & ICT"]}
        ctas={[{ label: "Request a confidential board diagnostic", href: CTA.href }]}
      />

      <section className="section section--tint">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> How we read a sector
              </p>
              <h2 className="reveal">Three lenses decide the timetable.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                Sector knowledge is not a list of contacts. It is knowing which questions a regulator,
                a customer or a counterparty will ask — and in what order. Before any marketing, we
                read every mandate through three lenses.
              </p>
            </div>
          </div>
          <div className="lens-grid">
            {LENSES.map(([num, name, line]) => (
              <article className="lens-card reveal" key={num}>
                <p className="num">{num}</p>
                <h3>{name}</h3>
                <p>{line}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {SECTORS.map((s, i) => (
        <section className={`section sector-section${i % 2 === 0 ? "" : " section--tint"}`} key={s.num} id={s.name.toLowerCase().replace(/[^a-z]+/g, "-")} aria-labelledby={`sector-${s.num}`}>
          <div className="container">
            <div className="grid sector-split">
              <div className="sector-head">
                <p className="num">{s.num}</p>
                <p className="sector-marker">{s.marker}</p>
                <h2 id={`sector-${s.num}`}>{s.name}</h2>
                <p className="sector-profile">{s.profile}</p>
                <figure className="sector-photo-frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.img} alt={s.alt} width={IMG_DIMS[s.img]?.[0] ?? 1152} height={IMG_DIMS[s.img]?.[1] ?? 864} loading="lazy" />
                </figure>
              </div>
              <dl className="capability-facts">
                <div className="fact-row">
                  <dt>Transaction types</dt>
                  <dd>{s.transactions}</dd>
                </div>
                <div className="fact-row">
                  <dt>Sector considerations</dt>
                  <dd>{s.considerations}</dd>
                </div>
                <div className="fact-row">
                  <dt>Ownership and integration</dt>
                  <dd>{s.ownership}</dd>
                </div>
                <div className="fact-row">
                  <dt>Regulatory notes</dt>
                  <dd>{s.regulatory}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      ))}

      <section className="section" aria-labelledby="sector-faq-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Questions and answers
              </p>
              <h2 className="reveal" id="sector-faq-title">Sector questions boards ask.</h2>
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
        title="Bring the sector question to a partner."
        body="A confidential diagnostic covers the licences, thresholds and continuity obligations your sector attaches to a change of ownership — and what the next quarter should decide."
      />
    </>
  );
}
