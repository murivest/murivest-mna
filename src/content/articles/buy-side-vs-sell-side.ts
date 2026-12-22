import type { Article } from '../types';

export const buySideVsSellSide: Article = {
  slug: 'buy-side-vs-sell-side-ma',
  title: 'Buy-Side vs Sell-Side M&A: Leverage and Process',
  seoTitle: 'Buy-Side vs Sell-Side M&A: How Process, Leverage and Risk Differ',
  dek: 'The same transaction looks different from each side of the table. The board that understands the other side’s pressures negotiates better.',
  category: 'DEAL PROCESS',
  kind: 'Briefing',
  date: '2026-11-27',
  dateDisplay: '27 November 2026',
  minutes: 7,
  metaDesc:
    'Buy-side vs sell-side M&A explained for boards: how process, information, leverage, valuation and risk differ on each side of a transaction.',
  keyPoints: [
    'Sell-side process is built to create competition; buy-side process is built to create certainty.',
    'The sell-side controls the information and the timetable. The buy-side controls the price and the conditions.',
    'Sellers sell the future; buyers buy the evidence. Diligence is where the two stories meet.',
    'Exclusivity is valuable to a buyer but should only be granted after a seller has tested competition.',
    'A board should know which side it is on, and which side its adviser is really serving.',
  ],
  topics: ['buy-side', 'sell-side', 'negotiation', 'process'],
  faqs: [
    {
      q: 'What is the difference between buy-side and sell-side M&A?',
      a: 'Sell-side M&A advises the owner or company being sold, running the process, materials and buyer competition. Buy-side M&A advises the acquirer, screening targets, valuing them, running diligence and negotiating the purchase. Both can be complex; the incentives and timetable differ.',
    },
    {
      q: 'Which is harder, buying or selling?',
      a: 'Selling is harder when the market is thin or the asset is unusual; buying is harder when competition is strong and integration is complex. The real difficulty is usually in the preparation, not the label.',
    },
    {
      q: 'Can one adviser represent both sides?',
      a: 'Murivest does not. It acts for one client on one side of a transaction, and checks conflicts before the first substantive call.',
    },
  ],
  body: [
    {
      t: 'lead',
      text: 'A seller wants the highest price with the fewest conditions. A buyer wants the lowest price with the most certainty. That sounds obvious, but the two sides run different processes to get there — and the difference explains most of the friction in a negotiation.',
    },
    { t: 'h2', id: 'sell-side', text: 'The sell-side: create a market' },
    {
      t: 'p',
      text: 'A sell-side process is designed to create competition. The adviser prepares the company, writes the story, selects buyers, controls the data room and sets deadlines. The aim is to make several credible buyers compete at the same time, so the seller can compare price, certainty and conditions.',
    },
    {
      t: 'p',
      text: 'The seller holds two advantages. It controls the information that buyers see and the timetable they must follow. It also knows more about the business than any bidder. But those advantages disappear if the process leaks, if the buyer list is weak, or if the seller allows itself to be rushed into exclusivity with one bidder before testing the market.',
    },
    { t: 'h2', id: 'buy-side', text: 'The buy-side: buy certainty' },
    {
      t: 'p',
      text: 'A buy-side process is designed to reduce risk. The adviser helps the buyer find targets, test the strategic case, value the business, plan diligence and structure the offer. The buyer’s power lies in price, conditions and the ability to walk away. But the buyer often has less information and must rely on the seller’s timetable and disclosures.',
    },
    {
      t: 'p',
      text: 'This is why a disciplined buyer starts before the seller’s process. It writes the strategy and walk-away price early. It prepares financing evidence. It identifies the risks that matter and designs diligence around them. Then, when it enters the process, it can move quickly without losing control of the price.',
    },
    {
      t: 'table',
      head: ['Dimension', 'Sell-side', 'Buy-side'],
      rows: [
        ['Objective', 'Maximise value and certainty', 'Acquire at a price that creates value'],
        ['Information', 'Controls the data room', 'Requests and tests the data'],
        ['Timetable', 'Sets deadlines for bids', 'Must respond within the seller’s process'],
        ['Leverage', 'Competition among bidders', 'Price, conditions and ability to walk away'],
        ['Main risk', 'Leaking the process or losing tension', 'Overpaying or inheriting hidden liabilities'],
        ['Key output', 'Clean process and best available terms', 'A signed deal that can be integrated'],
      ],
      caption: 'The same deal, seen from each side. Good advisers on both sides understand the other column.',
    },
    { t: 'h2', id: 'where-it-goes-wrong', text: 'Where negotiations go wrong' },
    {
      t: 'p',
      text: 'Most disputes come from mismatched expectations about risk. A seller says the business will grow. A buyer says it needs protection if it does not. A seller agrees to an earn-out but wants management control. A buyer wants warranties that cover every known issue. The disagreement is not about price alone. It is about who carries uncertainty.',
    },
    {
      t: 'callout',
      title: 'The negotiation map',
      text: 'For every material term, ask which side is best placed to manage the risk. Price, warranties, earn-outs and conditions should allocate risk to the party who can control it — or be priced accordingly.',
    },
    { t: 'h2', id: 'board', text: 'What the board should watch' },
    {
      t: 'ol',
      items: [
        'Know which side your adviser is on, and confirm conflict checks in writing.',
        'For sellers: do not grant exclusivity before you have a comparable alternative.',
        'For buyers: do not let competitive pressure replace your walk-away price.',
        'Agree the decision gates in advance: who can talk to whom, and who approves a binding offer.',
        'Keep a negotiation log. Memory is selective; the record protects the board.',
      ],
    },
    {
      t: 'p',
      text: 'The best negotiators are not the toughest. They are the best prepared. They understand the other side’s process, incentives and risks. That understanding is what turns a position into an agreement.',
    },
  ],
};
