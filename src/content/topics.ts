/**
 * The question bank: what boards, owners and funders actually ask, grouped by
 * subject. Each question links to the research paper that carries the answer.
 */

export interface Topic {
  q: string;
  a: string;
  href: string;
}

export interface TopicGroup {
  name: string;
  slug: string;
  intro: string;
  questions: Topic[];
}

export const TOPIC_GROUPS: TopicGroup[] = [
  {
    name: 'Valuation and price',
    slug: 'valuation-and-price',
    intro: 'What a number is worth, and what it is standing on.',
    questions: [
      {
        q: 'How do you buy out a company the market has undervalued?',
        a: 'Screen against replacement cost, book with quality, and cash generation; name the reason for the discount; then move control through a catalyst, not patience.',
        href: '/research/buying-the-undervalued-company',
      },
      {
        q: 'Is CAPM enough to price a transaction?',
        a: 'It is a negotiation instrument: wrong in nameable ways, useful because every input can be defended and argued in the room.',
        href: '/research/capm-in-the-deal-room',
      },
      {
        q: 'When does Tobin\u2019s q argue for buying rather than building?',
        a: 'When the sector\u2019s ratio of market value to replacement cost falls below one, and the assets are not obsolete. Timing follows the ratio, not the narrative.',
        href: '/research/tobins-q-and-the-timing-of-a-transaction',
      },
      {
        q: 'What is a control premium, and what should it cost?',
        a: 'The price of the rights a minority holder never had. Evidence puts block premia near fourteen percent on average, with a spread that depends entirely on enforcement.',
        href: '/research/what-a-control-premium-actually-buys',
      },
      {
        q: 'What is a margin of safety in a bid?',
        a: 'The free cash flow yield minus the cost of capital, computed at trough assumptions, positive before the first call is made.',
        href: '/research/buying-the-undervalued-company',
      },
      {
        q: 'Why is the working capital peg litigated so often?',
        a: 'Because it is the last place cash moves without a headline number, and the definition of debt-like items rides on the same paragraph.',
        href: '/research/diligence-that-prices-risk',
      },
    ],
  },
  {
    name: 'Structures',
    slug: 'structures',
    intro: 'How control and obligations are actually held.',
    questions: [
      {
        q: 'Joint venture or acquisition: how is the choice made?',
        a: 'By transaction costs. Where each party holds an asset the other cannot buy cleanly, a venture wins; where the asset can simply be bought, buy it.',
        href: '/research/joint-ventures-structure-before-the-signature',
      },
      {
        q: 'How is a fifty-fifty deadlock broken?',
        a: 'With machinery drafted in calm: escalation ladders, then buy-sell mechanisms such as the Russian roulette or the Texas shoot-out, which convert deadlock into a price.',
        href: '/research/joint-ventures-structure-before-the-signature',
      },
      {
        q: 'What does an earn-out actually settle?',
        a: 'A genuine information gap diligence cannot close. Everything else it settles badly, which is why the measurement terms are drafted like a court order.',
        href: '/research/diligence-that-prices-risk',
      },
      {
        q: 'What does a liquidation preference do at exit?',
        a: 'It converts the buyer\u2019s headline number into a distribution before anyone shares, and the conversion decision decides which column applies.',
        href: '/research/venture-backed-exits-what-the-cycle-teaches',
      },
      {
        q: 'Why does control shift with performance in venture contracts?',
        a: 'Because staged capital buys contingent control, an insight from incomplete-contract theory that practice confirmed clause by clause.',
        href: '/research/venture-backed-exits-what-the-cycle-teaches',
      },
    ],
  },
  {
    name: 'Process',
    slug: 'process',
    intro: 'The sequence that decides the outcome before it starts.',
    questions: [
      {
        q: 'Pre-emption or auction: when is a bilateral negotiation right?',
        a: 'When a regulator, a creditor or a calendar forces timing, pre-emption beats any auction, and the prepared party is the one still standing.',
        href: '/research/buying-the-undervalued-company',
      },
      {
        q: 'Why do diligence findings need a number?',
        a: 'Because a finding without a number is a rumour, and a number without an allocation is a decision nobody made.',
        href: '/research/diligence-that-prices-risk',
      },
      {
        q: 'What turns undervaluation into a transaction?',
        a: 'A catalyst: stake building plus an approach, a tender offer, a statutory merger, or a motivated seller. Drift converts nothing.',
        href: '/research/buying-the-undervalued-company',
      },
      {
        q: 'What must a young company prove before a sale process?',
        a: 'A clean cap table, IP assignments, change-of-control coverage, and conversion mechanics a stranger can model in an afternoon.',
        href: '/research/venture-backed-exits-what-the-cycle-teaches',
      },
    ],
  },
  {
    name: 'Capital and funding',
    slug: 'capital-and-funding',
    intro: 'What the money\u2019s structure signals, and who carries the risk.',
    questions: [
      {
        q: 'How do venture capital cycles time an exit?',
        a: 'Public-market valuations open and close the window; staged financing decides who has patience, and the sale is sequenced against both.',
        href: '/research/venture-backed-exits-what-the-cycle-teaches',
      },
      {
        q: 'What does the cost of equity do to a bid?',
        a: 'Everything. Two points of discount rate move a valuation by a third, which is why the input argument is the negotiation.',
        href: '/research/capm-in-the-deal-room',
      },
      {
        q: 'Why does free cash flow discipline matter before a buy-out?',
        a: 'Because leverage enforces discipline the organisation did not have, and the covenant room is negotiated before the price, not after it.',
        href: '/research/buying-the-undervalued-company',
      },
      {
        q: 'Does the firm raise capital or place equity?',
        a: 'No. The firm does not raise capital, does not place equity and does not invest. It coordinates with the party providing financing and keeps its fee independent of it.',
        href: '/what-we-do#buy-outs',
      },
    ],
  },
  {
    name: 'Regulation and law',
    slug: 'regulation-and-law',
    intro: 'The clocks that are not the parties\u2019 to set.',
    questions: [
      {
        q: 'Which filings set the timetable of a mid-market deal?',
        a: 'Merger control where thresholds cross, foreign-investment screening where technology or data geography triggers, and sector consents where licences move.',
        href: '/research/the-clearance-ledger',
      },
      {
        q: 'What is gun-jumping, and why does it cost so much?',
        a: 'Closing or integrating before clearance. Standstill rules carry fines of up to ten percent of worldwide turnover, which makes early integration the most expensive habit in the file.',
        href: '/research/the-clearance-ledger',
      },
      {
        q: 'What duties does a board carry once a sale is real?',
        a: 'A duty to secure the best price reasonably available, with process discipline the standard by which the file is later judged.',
        href: '/research/what-a-control-premium-actually-buys',
      },
      {
        q: 'How does the endgame of a takeover get designed?',
        a: 'Backwards from the thresholds: disclosure tranches, the thirty percent mandatory-offer line, and the ninety percent squeeze-out.',
        href: '/research/what-a-control-premium-actually-buys',
      },
    ],
  },
];
