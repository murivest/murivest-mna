import type { Article } from '../types';

export const control: Article = {
  slug: 'what-a-control-premium-actually-buys',
  title: 'What a Control Premium Actually Buys',
  dek: 'Premia look irrational until you name what they buy. The evidence, the duties, the squeeze-out thresholds, and the discipline that keeps a bid honest.',
  category: 'CORPORATE FINANCE',
  date: '2026-04-02',
  dateDisplay: '2 April 2026',
  minutes: 12,
  metaDesc:
    'Control premia look irrational until you name what they buy. The evidence, board duties in a sale, squeeze-out thresholds and the discipline of a ceiling.',
  keyPoints: [
    'The premium prices private benefits and the right to redirect cash flows.',
    'Evidence puts block premia at a double-digit average, with enormous spread.',
    'Duties change mid-process: a board running a sale runs it for price.',
    'Thresholds, thirty percent and ninety percent, decide how the endgame is built.',
  ],
  topics: ['control-premiums', 'undervalued-buyouts', 'venture-cycles-exits'],
  body: [
    {
      t: 'lead',
      text: 'A control premium is not a bidding reflex. It is the price of a bundle: the right to change management, redirect cash, restructure assets, and end the separation between ownership and control that the minority shareholder pays for in patience. Name the bundle and the premium becomes a budget. Fail to name it and the premium becomes the deal.',
    },
    {
      t: 'h2',
      id: 'evidence',
      text: 'What the evidence says',
    },
    {
      t: 'p',
      text: 'Two literatures set the range. In tender offers, premia over the pre-offer price have historically run in a band around thirty to forty percent in successful campaigns, the classic sample being Bradley, Desai and Kim (1988), where the buyer pays publicly and the board is not in the room. In negotiated block transactions, Dyck and Zingales (2004) measured premia across markets and enforcement environments: an average near fourteen percent of equity value, with a spread from about one to sixty-five, tracking how much private benefit a controlling position can extract where institutions let it.',
    },
    {
      t: 'p',
      text: 'The spread is the lesson. The premium is not a constant of nature; it is the price of whatever the local legal environment lets a controller do. The same bundle of rights is worth wildly different amounts in different enforcement settings, which is why premia are benchmarked within a jurisdiction and a legal framework, never across them.',
    },
    {
      t: 'h2',
      id: 'bundle',
      text: 'The bundle, priced',
    },
    {
      t: 'ul',
      items: [
        'Cash-flow redirection: the ability to set dividend policy, recut reinvestment, and apply the discipline that free cash flow otherwise escapes (Jensen, 1986).',
        'Capability combination: the synergies the market cannot price from outside, which the buyer must be able to deliver, since paying for synergy the buyer cannot build is the textbook overpayment.',
        'Governance reset: board composition, management change, and the ending of entrenchment (Bebchuk, Coates and Subramanian, 2002, measured how expensive staggered boards made that reset).',
        'Information and speed: control shortens the distance between decision and execution, which has a price the market cannot capture for a minority holder.',
      ],
    },
    {
      t: 'p',
      text: 'Against the bundle stand the documented failure modes. Roll (1986) put the dominant acquirers\u2019 overbidding down to hubris: winners who pay more than anyone else for the same bundle because they mistake confidence for information. The budget discipline, ceiling set before the approach, tested against the value-created equation, is the procedural answer.',
    },
    {
      t: 'formula',
      expr: '<span class="ft">Premium budget</span>&nbsp;<span class="fo">=</span> <span class="ft">Synergies</span>&nbsp;<span class="fo">−</span> <span class="ft">Cost to integrate</span>&nbsp;<span class="fo">−</span> <span class="ft">Required value created</span>',
      note: 'The ceiling the bid may never cross. Everything above the budget belongs to the seller, and giving it away is the hubris hypothesis in practice.',
      source: 'Standard deal arithmetic',
    },
    {
      t: 'h2',
      id: 'duties',
      text: 'The seller\u2019s side: duties in a sale',
    },
    {
      t: 'p',
      text: 'Once a sale is real, the board\u2019s duties change character. The doctrine is American and widely influential: Unocal Corp. v. Mesa Petroleum (493 A.2d 946, Del. 1985) requires a board defending against a threat to show reasonable conduct proportionate to it, and Revlon, Inc. v. MacAndrews & Forbes Holdings (506 A.2d 173, Del. 1986) holds that when the company is for sale, the board\u2019s duty shifts to securing the best price reasonably available for shareholders. The practical effect reaches far beyond the home jurisdiction: once the process is public, process discipline, competing bids documented, no deal-protection without justification, becomes the standard by which the file is later judged.',
    },
    {
      t: 'p',
      text: 'Minority shareholders face the mirror problem. Grossman and Hart (1980) showed why partial tender offers are structurally hard: the premium must be shared with every holder, so no single shareholder will tender unless the buyer can dilute holdouts afterwards. The mechanisms that solve it, two-tier offers, high initial stakes, statutory squeeze-outs, are exactly the mechanisms disclosure rules and duties now regulate most closely.',
    },
    {
      t: 'h2',
      id: 'thresholds',
      text: 'Thresholds: the endgame arithmetic',
    },
    {
      t: 'p',
      text: 'Control thresholds are where the endgame is designed. In codes descended from the UK Takeover Code, a stake crossing thirty percent triggers a mandatory offer for the remaining shares, and acceptance at ninety percent opens the statutory squeeze-out of the rest. Short-form merger provisions, such as Delaware\u2019s \u00a7 253 where a ninetieth-percent parent completes the minority\u2019s buyout without a vote, serve the same function from the structural side. The buyer\u2019s stake plan is drafted backwards from these numbers: how the position is built, what disclosure each tranche triggers, and what happens to the holders who never tender.',
    },
    {
      t: 'table',
      head: ['Position', 'What it confers', 'What it does not'],
      rows: [
        ['Below 30%', 'Influence, board presence, information rights', 'The endgame; mandatory-offer thresholds untripped'],
        ['30% to just under 50%', 'Mandatory-offer trigger (Code jurisdictions); blocking rights in most votes', 'Unilateral control of ordinary resolutions'],
        ['50.1%', 'Ordinary resolutions; the right to change what the market could only watch', 'Special resolutions; constitutional amendments'],
        ['90%+', 'Squeeze-out of the minority; short-form merger routes', 'Nothing left to buy; only integration left to run'],
      ],
      caption: 'The rights ladder. The premium buys the step, and the step decides the price of the rest.',
    },
    {
      t: 'callout',
      title: 'The discipline',
      text: 'The premium buys the right to change what the market could only watch. The bid stays honest when the ceiling is written before the approach and honoured after the room gets emotional.',
    },
    {
      t: 'refs',
      items: [
        'Bradley, M., Desai, A., and Kim, E. Han (1988). \u201cSynergistic Gains in Horizontal Acquisitions.\u201d Journal of Financial Economics 20: 3\u201340.',
        'Dyck, A., and Zingales, L. (2004). \u201cPrivate Benefits of Control: An International Comparison.\u201d Journal of Finance 59(2): 537\u2013600.',
        'Grossman, S., and Hart, O. (1980). \u201cTakeover Bids, the Free-Rider Problem, and the Theory of the Corporation.\u201d Bell Journal of Economics 11(1): 42\u201364.',
        'Jensen, M. (1986). \u201cAgency Costs of Free Cash Flow, Corporate Finance, and Takeovers.\u201d American Economic Review 76(2): 323\u2013329.',
        'Roll, R. (1986). \u201cThe Hubris Hypothesis of Corporate Takeovers.\u201d Journal of Business 59(2): 197\u2013216.',
        'Bebchuk, L., Coates, J., and Subramanian, G. (2002). \u201cThe Powerful Antitakeover Force of Staggered Boards: Theory, Evidence and Policy.\u201d Stanford Law Review 54: 887.',
        'Unocal Corp. v. Mesa Petroleum, 493 A.2d 946 (Del. 1985).',
        'Revlon, Inc. v. MacAndrews & Forbes Holdings, Inc., 506 A.2d 173 (Del. 1986).',
        'Delaware General Corporation Law \u00a7 253 (merger between parent and subsidiary).',
        'The UK Takeover Code, Rules 9 and 15 (mandatory offer and squeeze-out).',
      ],
    },
  ],
};
