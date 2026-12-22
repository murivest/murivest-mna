import type { Article } from '../types';

export const valuationMultiples: Article = {
  slug: 'valuation-multiples-board-guide',
  title: 'Valuation Multiples: What Boards Get Wrong',
  seoTitle: 'Valuation Multiples in M&A: What Boards Get Wrong About EBITDA and Growth',
  dek: 'A multiple is a shorthand for a set of assumptions. When the assumptions change, the multiple stops meaning anything. Here is how to test one.',
  category: 'VALUATION',
  kind: 'Briefing',
  date: '2026-12-08',
  dateDisplay: '8 December 2026',
  minutes: 8,
  metaDesc:
    'M&A valuation multiples explained for boards: EBITDA quality, revenue multiples, growth, margins, control premiums and why comparables mislead.',
  keyPoints: [
    'A multiple is not a valuation. It is a compressed discounted cash flow with assumptions hidden inside.',
    'The quality of EBITDA matters as much as its size: maintenance capex, working capital and one-off adjustments decide cash conversion.',
    'Comparable multiples must be adjusted for size, growth, margin, customer concentration and liquidity.',
    'Revenue multiples are useful only when margins and retention are comparable, or when profit is not yet meaningful.',
    'The buyer’s synergy case belongs in cash flow, not in a higher multiple.',
  ],
  topics: ['valuation', 'ebitda', 'comparables', 'control-premiums'],
  faqs: [
    {
      q: 'What is a good M&A valuation multiple?',
      a: 'The right multiple depends on the sector, growth, margins, risk and the strategic value to the buyer. A “good” multiple is one that is supported by cash flow and comparable transactions after adjusting for those differences. There is no universal number.',
    },
    {
      q: 'What is the difference between EBITDA and adjusted EBITDA?',
      a: 'EBITDA is earnings before interest, taxes, depreciation and amortisation. Adjusted EBITDA adds back items management considers non-recurring. Buyers should test whether those items are truly one-off and whether the add-backs reflect real cash costs.',
    },
    {
      q: 'Why do two buyers pay different prices for the same company?',
      a: 'Because value depends on what each buyer can do with the asset. A strategic buyer can add synergies, a financial buyer may use leverage and a different exit plan, and a buyer with an existing licence may avoid a long approval. Different value means different prices.',
    },
  ],
  body: [
    {
      t: 'lead',
      text: 'Boards like multiples because they are simple. “Six times EBITDA” is easy to say in a meeting. The trouble is that a multiple hides more than it shows. It compresses a whole set of assumptions about growth, risk, reinvestment and timing into one number. When those assumptions do not match, the comparison is worse than useless.',
    },
    { t: 'h2', id: 'what-a-multiple-is', text: 'A multiple is a discounted cash flow in disguise' },
    {
      t: 'p',
      text: 'A valuation multiple is roughly the price an investor pays for each unit of earnings or revenue. Underneath, it reflects how much cash the business will generate, how fast it will grow and how risky that cash is. Two companies with the same EBITDA can deserve very different multiples.',
    },
    {
      t: 'formula',
      expr: 'EV / EBITDA = (Free cash flow / EBITDA) × (1 / (WACC − growth))',
      note: 'A simplified link between a multiple and the underlying value drivers. Higher cash conversion and growth raise the multiple; higher risk lowers it.',
    },
    {
      t: 'p',
      text: 'This is why arguing about the multiple without arguing about the drivers is a circular conversation. When a seller says “comparable companies trade at eight times”, the right response is to ask how the comparable’s growth, margins, capital intensity and risk compare with this company.',
    },
    { t: 'h2', id: 'ebitda-quality', text: 'Test the quality of the earnings' },
    {
      t: 'p',
      text: 'EBITDA is a starting point, not a cash measure. It ignores capital expenditure needed to maintain the business, changes in working capital and the real cost of replacing assets. A company with high EBITDA and heavy maintenance capex can be worth less than a lower-margin business that converts cash quickly.',
    },
    {
      t: 'ul',
      items: [
        'Adjustments: are they truly one-off, or does the company add them back every year?',
        'Owner compensation: is management paid at market rates, and what will the buyer pay?',
        'Working capital: does growth consume cash, and is the normal level understood?',
        'Capex: what is required to keep the asset base and grow capacity?',
        'Customer concentration: how much of the revenue depends on a few relationships that could leave?',
      ],
    },
    { t: 'h2', id: 'comparables', text: 'Use comparables carefully' },
    {
      t: 'p',
      text: 'Comparable company analysis is useful because it tests what public markets are paying for similar businesses. But listed companies differ from private mid-market companies in size, liquidity, governance and disclosure. A small, founder-led business should normally trade at a discount to a listed peer unless a buyer sees specific value.',
    },
    {
      t: 'p',
      text: 'Precedent transactions are often a better starting point for control deals because they include a premium for control. But check the conditions: Was the deal competitive? Was the buyer strategic? Did the price include synergies? Was the market in a boom? And was the target distressed, which can make the multiple look artificially high or low?',
    },
    {
      t: 'callout',
      title: 'The comparability test',
      text: 'For every comparable, write down one reason it deserves a higher multiple than your company and one reason it deserves a lower one. If you cannot finish the sentence, the comparable is not evidence.',
    },
    { t: 'h2', id: 'revenue', text: 'When revenue multiples make sense' },
    {
      t: 'p',
      text: 'Revenue multiples are common for high-growth software and technology businesses where profit is thin or reinvested. They can be useful when the business has recurring revenue, high retention and a clear path to margin. But they become dangerous when applied to low-margin, project-based businesses or when growth is slowing.',
    },
    {
      t: 'p',
      text: 'The key question is: what will the buyer eventually earn from this revenue? If gross margin, churn and sales cost are not comparable, comparing revenue multiples is comparing apples with pears. A 5x revenue business with 80% gross margin and 110% net retention can be cheaper than a 2x revenue business with 20% margins and high churn.',
    },
    { t: 'h2', id: 'premium', text: 'Control premiums and synergies' },
    {
      t: 'p',
      text: 'A buyer of control gets rights a minority shareholder does not have: setting strategy, hiring management, controlling cash flow and deciding on a sale. Part of the premium pays for those rights. Part pays for synergies the buyer expects to create. The board should know which part is which — and should not pay a synergy price to a seller who cannot deliver it.',
    },
    {
      t: 'p',
      text: 'For the seller, the lesson is to build a process with more than one credible buyer. A competitive process is often the most reliable way to move a multiple, because it shows the market’s view rather than one buyer’s model. For the buyer, the lesson is to write the walk-away price before the process creates pressure.',
    },
    { t: 'h2', id: 'practical', text: 'A practical board checklist' },
    {
      t: 'ol',
      items: [
        'Ask for a bridge from reported EBITDA to normalised, cash-generating EBITDA.',
        'Compare the target with at least three listed peers and three precedent deals, adjusted for size and risk.',
        'Run a downside case where revenue falls and costs do not.',
        'Split the price into standalone value and synergy value; state who is paying for each.',
        'Record the assumptions the board relied on, so it can judge the deal later against evidence rather than memory.',
      ],
    },
    {
      t: 'p',
      text: 'A multiple is a useful tool for a board that knows what is inside it. For a board that does not, it is a number that creates false confidence. The discipline is to move between the shorthand and the cash flows until both tell the same story.',
    },
  ],
};
