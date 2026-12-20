/** The six-step mandate process. One data source, two renders:
 *  a compact strip on the homepage and the full board-memo walk on /process. */

export interface Step {
  num: string;
  name: string;
  /** One-line definition used in compact renders. */
  line: string;
  goal: string;
  activities: string;
  information: string;
  gate: string;
  deliverables: string;
  stakeholders: string;
}

export const STEPS: Step[] = [
  {
    num: "01",
    name: "Diagnose",
    line: "Where the company stands, and what the transaction must solve.",
    goal: "Establish what the transaction must solve — and what it must not break.",
    activities:
      "Balance-sheet and ownership review; stakeholder map; capital-threshold and licence scan; a constraints register the board signs.",
    information:
      "Audited or management accounts; cap table or shareholding record; licence inventory; NDAs and exclusivity terms already in force.",
    gate: "The board confirms mandate scope in writing: what is in the perimeter, what is not, and what the process may tell the market.",
    deliverables: "Diagnostic memo; process letter; working calendar with the regulatory dates fixed first.",
    stakeholders: "Board and committee chairs; CFO; company secretary; general counsel; auditors where engaged.",
  },
  {
    num: "02",
    name: "Position",
    line: "The story, the numbers and the materials a counterparty will rely on.",
    goal: "Build the materials a counterparty, regulator or financing party will rely on — before anyone sees them.",
    activities:
      "Transaction rationale and equity story; valuation frame; information pack drafted and tiered; diligence readiness review.",
    information: "Financial model; contract inventory; organisational structure; prior approaches or offers on record.",
    gate: "The board signs off the position: the story, the numbers, and the red lines negotiation may not cross.",
    deliverables: "Position pack; valuation frame; disclosure plan with confidentiality tiers.",
    stakeholders: "Board; CFO and finance team; external counsel and auditors as required.",
  },
  {
    num: "03",
    name: "Match",
    line: "Counterparties found, qualified and approached under NDA.",
    goal: "Find, qualify and approach the counterparties worth the board's attention.",
    activities:
      "Long list and qualification; approach strategy per counterparty; NDA negotiation; first exchanges under confidentiality.",
    information: "Market map; prior contact history; conflict-check results; the competitive-tension plan.",
    gate: "The board approves who is approached, in what order, and who is told what.",
    deliverables: "Counterparty register; NDA set; approach record; tension plan.",
    stakeholders: "Board; counterpart principals under NDA; referrers — law firms, accountants, sector specialists — where instructed.",
  },
  {
    num: "04",
    name: "Negotiate",
    line: "Terms, price and protections argued with leverage, not hope.",
    goal: "Convert interest into terms: price, structure and protections argued with leverage.",
    activities:
      "Process and timetable discipline; offer comparison; term-sheet negotiation; exclusivity management; documentation instruction.",
    information: "Bid records; diligence findings priced and allocated; financing evidence; market comparables.",
    gate: "The board selects the counterparty and approves the term sheet; exclusivity is granted only after that decision.",
    deliverables: "Negotiation log; offer comparison; term sheet; completion conditions register.",
    stakeholders:
      "Board; counterpart principals; counsel; financing parties — whose identity is disclosed and whose role never sets our fee.",
  },
  {
    num: "05",
    name: "Clear",
    line: "Regulatory sequencing run to the letter, in every jurisdiction.",
    goal: "Run the regulatory sequence to the letter, in every jurisdiction the transaction touches.",
    activities:
      "Consent and notification inventory; filings prepared and lodged; regulator engagement managed; conditions tracked to the day.",
    information: "Licence inventory; ownership-disclosure requirements; filing calendars; precedent decisions.",
    gate: "No signing or closing step moves ahead of a required notification or consent. Standstill discipline is absolute.",
    deliverables: "Clearance ledger; filing record; regulator correspondence log; conditions-precedent tracker.",
    stakeholders: "Regulators and supervisors; general counsel; specialist counsel; counterpart advisers.",
  },
  {
    num: "06",
    name: "Close",
    line: "Signing to completion, with the process held to the end.",
    goal: "Hold the process from signature to completion — money, licences and handover, in order.",
    activities:
      "Conditions-precedent run-down; funds flow and completion mechanics; transition and communication plan; post-completion obligations.",
    information: "Approvals on hand; funds confirmation; handover schedules; day-one requirements.",
    gate: "The board authorises completion against the conditions register. Nothing closes on assumption.",
    deliverables: "Completion record; funds-flow statement; day-one plan; post-completion calendar.",
    stakeholders:
      "Board; counterpart principals; counsel; banks; registrar and licensed authorities; employees and their representatives, informed per plan.",
  },
];
