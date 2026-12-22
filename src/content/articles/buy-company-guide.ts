import type { Article } from '../types';

export const buyCompanyGuide: Article = {
  slug: 'how-to-buy-a-company-csuite-guide',
  title: 'How to Buy a Company: A C-Suite Guide',
  seoTitle: 'How to Buy a Company: A C-Suite Guide to Value-Creating Acquisitions',
  dek: 'Acquisitions create value when the strategy, price and integration plan describe the same company. Most failures start long before diligence.',
  category: 'ACQUISITION STRATEGY',
  kind: 'Playbook',
  date: '2026-12-16',
  dateDisplay: '16 December 2026',
  minutes: 9,
  metaDesc:
    'How to buy a company: a C-suite guide to acquisition strategy, target screening, valuation, diligence, negotiation and integration planning.',
  keyPoints: [
    'Start with the strategic gap, not the target list. What must the acquisition do that building cannot?',
    'A target is worth more to one buyer than another only when that buyer can do something specific with it.',
    'The walk-away price should be written before the first meeting and tied to the value the buyer can create.',
    'Diligence must test the value case, not only the accounts: customers, talent, technology and integration risk.',
    'Integration planning starts before signing. The first hundred days are part of the purchase price.',
  ],
  topics: ['buy-side', 'valuation', 'synergy', 'integration'],
  faqs: [
    {
      q: 'How do companies create value from acquisitions?',
      a: 'By paying less than the value they can add. That value can come from cost synergies, revenue growth, removing a bottleneck, acquiring capability faster than building it, or buying an undervalued asset with a catalyst. If the premium eats the value created, the deal is a transfer to the seller.',
    },
    {
      q: 'What is the most common mistake buyers make?',
      a: 'Overpaying under competitive pressure or falling in love with the target before defining the walk-away price. The second most common is underinvesting in integration.',
    },
    {
      q: 'How long should acquisition diligence take?',
      a: 'For a mid-market private company, four to eight weeks of focused diligence is common once access begins. The exact time depends on complexity, but the scope should follow the value case and the risks that could break it.',
    },
  ],
  body: [
    {
      t: 'lead',
      text: 'Most boards can list the reasons acquisitions fail: the price was too high, the synergies did not arrive, culture clashed, the best people left. Those are symptoms. The disease is usually earlier: a strategy that did not require the deal, or a price that assumed a perfect execution.',
    },
    { t: 'h2', id: 'strategy', text: 'Step one: define the gap' },
    {
      t: 'p',
      text: 'Start with what the company cannot do fast enough on its own. A new geography, a licence, a product, a customer segment, a technology or a management team. Write it as a specific gap with a time frame. “Growth” is not a gap. “A licensed deposit-taking platform in two markets by the end of 2027” is.',
    },
    {
      t: 'p',
      text: 'Then ask whether buying is better than building or partnering. Buying is fast but expensive and risky. Building is slower but controllable. Partnering shares risk but limits control. A board that compares all three options makes a better decision — and often negotiates better because it has a credible alternative.',
    },
    { t: 'h2', id: 'screens', text: 'Step two: screen for fit and ability to pay' },
    {
      t: 'p',
      text: 'Build a long list from strategy, not from a banker’s book. Then filter it on three tests: Would this asset close our gap? Can we own it, given licences, regulation and politics? Can we create value that others cannot?',
    },
    {
      t: 'ul',
      items: [
        'Strategic fit: how directly the asset closes the gap.',
        'Ownership feasibility: regulatory, political and competitive constraints.',
        'Value creation: what we can do differently, and what it is worth.',
        'Affordability: cash, debt capacity and dilution.',
        'Executability: is there a willing seller or a realistic route to control?',
      ],
    },
    { t: 'h2', id: 'valuation', text: 'Step three: price the value, not the narrative' },
    {
      t: 'p',
      text: 'Use at least two valuation methods: trading comparables, precedent transactions and a discounted cash flow. For a control acquisition, the relevant number is the standalone value plus the value of improvements you can credibly deliver, less the cost and risk of delivering them. Then subtract the premium you must pay.',
    },
    {
      t: 'formula',
      expr: 'Net value created = Standalone value + Credible synergies − Premium paid − Integration cost',
      note: 'If this is negative at the price you are likely to pay, do not proceed. Hope is not a synergy.',
    },
    {
      t: 'p',
      text: 'Write the walk-away price and the assumptions behind it before management meetings begin. Review it when new facts arrive, not when competitive pressure rises. A disciplined buyer is willing to lose deals.',
    },
    { t: 'h2', id: 'diligence', text: 'Step four: diligence the thesis' },
    {
      t: 'p',
      text: 'Financial diligence confirms earnings quality, working capital and debt-like items. Commercial diligence tests whether customers will stay and whether the market is as large as claimed. Operational diligence tests whether the business can scale. People diligence tells you whether the team that built the company will stay.',
    },
    {
      t: 'p',
      text: 'For technology and AI targets, add a fourth question: does the company actually own what it sells? Check the IP chain, open-source exposure, data rights, customer change-of-control clauses and key-person dependence. A high-growth software business can be worth a fraction of its headline if the core technology is licensed or the data is not owned.',
    },
    {
      t: 'callout',
      title: 'The diligence rule',
      text: 'Every material finding should have a number and an owner. A finding without a number is a rumour. A number without a contractual response is a price reduction you forgot to ask for.',
    },
    { t: 'h2', id: 'negotiation', text: 'Step five: negotiate certainty' },
    {
      t: 'p',
      text: 'Price is only one term. The seller cares about certainty and speed. A buyer who can demonstrate committed financing, a clear approval path and a realistic timetable can win against a higher but conditional bid. Use that. In exchange, ask for protections: a locked-box or clearly defined completion mechanism, specific conditions, sensible indemnities and a clean transition.',
    },
    {
      t: 'p',
      text: 'Do not rely on earn-outs to bridge a valuation gap unless the gap is a real information problem that diligence cannot solve. Earn-outs that hide a disagreement about the future usually become disputes about the past.',
    },
    { t: 'h2', id: 'integration', text: 'Step six: plan the first hundred days before signing' },
    {
      t: 'p',
      text: 'Integration is not a post-closing project. Before signing, name the integration leader, agree the day-one decisions, identify the ten people you cannot lose, prepare retention plans and set the reporting rhythm. Then track synergy delivery against a baseline the board has approved, with owners and dates.',
    },
    {
      t: 'p',
      text: 'The best acquisitions feel boring after closing. Customers see no disruption. Employees know who leads them. The numbers arrive when promised. That is what a good process buys: not excitement, but delivery.',
    },
  ],
};
