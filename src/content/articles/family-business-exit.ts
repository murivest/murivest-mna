import type { Article } from '../types';

export const familyBusinessExit: Article = {
  slug: 'family-business-succession-exit',
  title: 'Family Business Succession: Prepare Before the Sale',
  seoTitle: 'Family Business Succession and Exit: How to Prepare Before Selling',
  dek: 'In a family company, the sale is never only a transaction. It is a succession decision, a trustee decision and often a family decision. Start early.',
  category: 'SUCCESSION',
  kind: 'Playbook',
  date: '2026-11-20',
  dateDisplay: '20 November 2026',
  minutes: 8,
  metaDesc:
    'Family business succession and exit playbook: governance, valuation, buyer options, family alignment and preparing a company for sale.',
  keyPoints: [
    'Family businesses typically need 18 to 36 months to prepare for a successful exit or succession.',
    'Align the family before the market: ownership, roles and expectations must be settled internally first.',
    'A trade sale, family buy-out, management buy-out and IPO are different processes with different buyers and clocks.',
    'The business must be able to run without the founder before a buyer will pay full value.',
    'A clean governance structure and audited accounts can add more value than a clever tax structure.',
  ],
  topics: ['succession', 'family-business', 'sell-side', 'governance'],
  faqs: [
    {
      q: 'How long should a family business plan for succession or sale?',
      a: 'Preparation usually takes 18 to 36 months. That includes governance clean-up, financial reporting, separating personal and business assets, family alignment and deciding the route: sale, buy-out or IPO.',
    },
    {
      q: 'Should a family sell to a trade buyer or to family members?',
      a: 'It depends on the family’s goals. A trade sale usually offers the highest price and full exit. A family or management buy-out preserves continuity but may require seller financing and a longer handover. The board should compare all routes before choosing.',
    },
    {
      q: 'What reduces the value of a family business?',
      a: 'Founder dependence, weak management depth, related-party transactions, unaudited accounts, unclear property title and family disputes. Each can be fixed with time; fixing them during a sale is expensive.',
    },
  ],
  body: [
    {
      t: 'lead',
      text: 'Family businesses hold a special place in most economies. They create long-term employment, hold communities together and often outlast their founders. They are also hard to sell. The buyer is not just acquiring a company. It is asking a family to let go of its history. That takes preparation, honesty and time.',
    },
    { t: 'h2', id: 'start-with-family', text: 'Start with the family, not the buyer' },
    {
      t: 'p',
      text: 'Before a valuation or buyer list, the family must agree what it wants. Does the next generation want to run the business? Do some shareholders want cash while others want to stay? Is the goal a full exit, a partial sale or a long succession? A board that enters a sale process with unresolved family questions will struggle to respond consistently to buyers.',
    },
    {
      t: 'p',
      text: 'Hold a formal family council or shareholder meeting. Document the objectives: minimum value, timing, employees’ future, legacy assets and the role of family members after closing. Where needed, use an independent facilitator. This is not a sign of weakness. It is the governance a serious buyer expects.',
    },
    { t: 'h2', id: 'governance', text: 'Make the business sellable without you' },
    {
      t: 'p',
      text: 'Most buyers pay a discount for founder dependence. If the founder is the chief salesperson, the main decision-maker and the relationship holder for key customers, the buyer is acquiring a risk. The fix is to build a management team, document decisions and transfer relationships before the process starts.',
    },
    {
      t: 'ul',
      items: [
        'Appoint a professional CEO or managing director if the founder is not ready to step back.',
        'Separate personal assets and expenses from business accounts, with clear documentation.',
        'Clean up related-party leases, loans and supplier arrangements.',
        'Produce audited or reviewed accounts for at least three years.',
        'Document licences, property title, IP and customer contracts.',
      ],
    },
    { t: 'h2', id: 'routes', text: 'Compare the exit routes' },
    {
      t: 'p',
      text: 'There is no single best route. Each suits a different family goal.',
    },
    {
      t: 'table',
      head: ['Route', 'Best when', 'Key trade-off'],
      rows: [
        ['Trade sale to a strategic buyer', 'The family wants a full exit and the highest price', 'Buyer may change the company culture and relocate functions'],
        ['Sale to private equity', 'Management wants to stay and grow with a partner', 'Requires a strong plan and a later exit for the investor'],
        ['Family or management buy-out', 'Continuity matters more than the last price increment', 'May need seller financing and a long handover'],
        ['Partial sale to a partner', 'The family wants liquidity and continued ownership', 'Shared control and governance can create deadlocks'],
        ['IPO', 'The company is large enough and wants public currency', 'Public scrutiny, cost and market timing risk'],
      ],
      caption: 'The right route depends on family goals, not only the highest valuation.',
    },
    { t: 'h2', id: 'prepare', text: 'Prepare the business for diligence' },
    {
      t: 'p',
      text: 'Once the route is clear, prepare for diligence as if a demanding buyer will inspect everything. Fix the obvious problems early: unclear title, missing contracts, non-compliant employee arrangements, environmental exposure and incomplete tax records. Each issue found late reduces price or delays closing.',
    },
    {
      t: 'p',
      text: 'A buyer will also ask how the family will behave after the sale. If the founder stays for a transition, define the role and the limits. If the family exits fully, communicate that clearly to employees and customers. Uncertainty about the founder’s future unsettles the very people the buyer needs to retain.',
    },
    {
      t: 'callout',
      title: 'The family question',
      text: 'What would it take for every shareholder to support a sale? Write the answer down before the first buyer meeting. If it changes under pressure, the process is not ready.',
    },
    { t: 'h2', id: 'communication', text: 'Plan the communication' },
    {
      t: 'p',
      text: 'Employees, customers and suppliers often hear about a sale before it is complete. A leak can damage trust. Prepare a short communication plan: who speaks, what is said, what stays confidential and when. Be honest about what will not change. Do not promise what the buyer has not agreed.',
    },
    {
      t: 'p',
      text: 'A family business can be sold well. It requires the same discipline as any transaction — numbers, buyer selection, process and negotiation — plus one extra ingredient: a family that has already had the difficult conversation. Start early. The price of waiting is paid in options lost.',
    },
  ],
};
