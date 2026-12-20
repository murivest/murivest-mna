/** Content for the large-corporate section. Descriptions of situations,
 *  not results: no deal claims, no invented figures. */

export interface Audience {
  name: string;
  line: string;
}

export const AUDIENCES: Audience[] = [
  {
    name: "African-headquartered groups",
    line: "Listed and privately held groups reshaping their portfolios: bolt-on acquisitions, regional consolidation, and the sale of units that no longer earn their capital.",
  },
  {
    name: "Fortune 500 groups with African operations",
    line: "Multinationals entering, expanding or restructuring their African footprint: local partner selection, subsidiary disposals and regional holding changes.",
  },
  {
    name: "State-owned and public counterparties",
    line: "Privatisations, concessions and public-private structures, where the counterparty is a ministry, a regulator or a state-owned enterprise.",
  },
  {
    name: "Private equity and DFI-backed platforms",
    line: "Buy-and-build programmes and exits that need a local execution team across several jurisdictions.",
  },
];

export interface MandateType {
  num: string;
  name: string;
  line: string;
}

export const MANDATE_TYPES: MandateType[] = [
  {
    num: "01",
    name: "Pan-African acquisitions",
    line: "Multi-country targets run on one valuation, one data room and one clearance sequence.",
  },
  {
    num: "02",
    name: "Market entry by acquisition",
    line: "A licence, a customer base and a management team acquired in one step instead of built over years.",
  },
  {
    num: "03",
    name: "Disposal of African subsidiaries",
    line: "Exits for multinationals: buyer universe, separation, transition services and consents.",
  },
  {
    num: "04",
    name: "Carve-outs and spin-offs",
    line: "Non-core divisions separated cleanly, with disclosure sequenced to protect the group's other negotiations.",
  },
  {
    num: "05",
    name: "Cross-border joint ventures",
    line: "Partner selection, contribution schedules, governance and deadlock provisions agreed before signing.",
  },
  {
    num: "06",
    name: "Takeovers and mergers of listed targets",
    line: "Offer structure, exchange and takeover-rule compliance, minority holders and the offer timetable.",
  },
  {
    num: "07",
    name: "Management and leveraged buy-outs",
    line: "Structure, funding-party coordination with the client's finance team, and the negotiation around both.",
  },
  {
    num: "08",
    name: "Regulated-sector consolidation",
    line: "Banks, insurers and other licensed businesses combining ahead of a capital or licensing deadline.",
  },
];

export const CLEARANCE_HEAD = ["Clearance layer", "What it decides", "Who holds it"] as const;

export const CLEARANCE: Array<[string, string, string]> = [
  [
    "Sector regulator",
    "Licence transfer, change-of-control consent and fit-and-proper review.",
    "Central bank, insurance or sector authority",
  ],
  [
    "Competition authority",
    "Merger notification and clearance, including regional regimes such as COMESA where a deal spans member states.",
    "National authority or regional commission",
  ],
  [
    "Exchange and takeover rules",
    "Offer mechanics, disclosure and minority protections for listed targets.",
    "Securities exchange and capital markets regulator",
  ],
  [
    "Foreign investment and exchange control",
    "Approval to hold, fund or repatriate across borders.",
    "Treasury, central bank or investment authority",
  ],
  [
    "Tax and stamp duty",
    "Structure, step plan and transfer costs.",
    "Revenue authority, confirmed with tax counsel",
  ],
  [
    "Employees and contracts",
    "Consultation, change-of-control clauses and key-customer consents.",
    "Counterparties and labour authorities",
  ],
];

export const CLEARANCE_NOTE =
  "Regimes differ by jurisdiction. Each mandate confirms the filing map with counsel before the first approach.";