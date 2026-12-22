import type { Article } from '../types';

export const ipoVsTradeSale: Article = {
  slug: 'ipo-vs-trade-sale-exit-route',
  title: 'IPO or Trade Sale? Choosing an Exit Route',
  seoTitle: 'IPO vs Trade Sale: How Boards Should Choose an Exit Route',
  dek: 'The 2026 market rewarded large, well-prepared IPOs and strategic buyers paid up for capability. The right exit depends on certainty, control and timing.',
  category: 'CAPITAL MARKETS',
  kind: 'Briefing',
  date: '2026-11-13',
  dateDisplay: '13 November 2026',
  minutes: 7,
  metaDesc:
    'IPO vs trade sale: compare proceeds, certainty, timing, disclosure and control to choose the right exit route for a company or private equity owner.',
  keyPoints: [
    'A trade sale usually offers more certainty and full control; an IPO offers public currency, partial liquidity and optionality.',
    'IPO windows are selective. 2026 proceeds were dominated by a few mega-listings, while many candidates stayed private.',
    'A dual-track process preserves leverage: the credible threat of a sale improves an IPO, and a credible listing improves a sale.',
    'Choose the route by the board’s objective: full exit, partial liquidity, independence or speed.',
    'The cost of an IPO is not just fees. It is disclosure, investor relations and quarterly scrutiny.',
  ],
  topics: ['ipo-readiness', 'exit-routes', 'capital-markets'],
  faqs: [
    {
      q: 'Is an IPO better than a trade sale?',
      a: 'Neither is universally better. An IPO works well for large, predictable, growth businesses that want public currency and partial liquidity. A trade sale often gives the owner a cleaner, faster and more certain exit. The board should compare both.',
    },
    {
      q: 'What is a dual-track exit?',
      a: 'Running an IPO preparation and a trade-sale process at the same time. It keeps options open and increases leverage with buyers and investors. It requires extra management effort and careful confidentiality.',
    },
    {
      q: 'Why do IPOs fail?',
      a: 'The most common reasons are weak readiness, a late change in market conditions, an unconvincing equity story, poor aftermarket performance and valuation expectations that ignore how investors price risk.',
    },
  ],
  body: [
    {
      t: 'lead',
      text: 'Every owner eventually faces the same question. Should we sell the company, or should we take it public? The answer is not “whichever values us higher”. It depends on what the board wants: cash now, a continuing stake, independence, certainty, or a new currency for future deals.',
    },
    { t: 'h2', id: 'two-markets', text: 'Two different markets' },
    {
      t: 'p',
      text: 'A trade sale is a negotiated private market. The buyer is usually a strategic company or a financial sponsor. They take control, run diligence and pay for value they can see or create. The process is private, the outcome is negotiated, and the buyer is often one or a few parties.',
    },
    {
      t: 'p',
      text: 'An IPO is a public market. The company sells shares to many investors, who usually buy a minority stake and value the business on future growth and public comparables. The process is public, the outcome is priced by the market, and the company must be ready for disclosure and investor scrutiny.',
    },
    {
      t: 'table',
      head: ['Question', 'Trade sale', 'IPO'],
      rows: [
        ['Who buys?', 'Strategic or financial buyer', 'Public investors, mostly minority stakes'],
        ['Proceeds', 'Full exit possible', 'Partial liquidity; founders often retain a stake'],
        ['Certainty', 'Negotiated; conditions must be met', 'Market-dependent; pricing can move'],
        ['Speed', 'Usually 6–12 months', '6–18 months, depending on readiness and window'],
        ['Control', 'Buyer takes control', 'Founders and management retain control with new duties'],
        ['Disclosure', 'Private diligence', 'Public reporting and continuous disclosure'],
        ['Future currency', 'None', 'Listed shares for acquisitions and compensation'],
      ],
      caption: 'A practical comparison. The right route follows the board’s objectives, not a generic ranking.',
    },
    { t: 'h2', id: 'when-ipo', text: 'When an IPO is the right route' },
    {
      t: 'p',
      text: 'An IPO makes sense when the company is large enough to attract institutional investors, has a predictable earnings story, can meet reporting deadlines and wants to stay independent. It is also useful if the board wants public shares to make later acquisitions or to reward employees. A partial sale of existing shares can give original shareholders liquidity without giving up control.',
    },
    {
      t: 'p',
      text: 'But the 2026 market showed how selective the window is. Global IPO proceeds reached $410 billion, yet just 1,125 companies listed and two mega-deals took 44% of the money. For every Anthropic or SpaceX, many smaller companies found investors unwilling to pay their preferred valuation.',
    },
    {
      t: 'callout',
      title: 'The IPO readiness question',
      text: 'If the company had to publish its next three years of numbers and explain any miss to public investors, would the board still want to be listed? If not, fix the story first.',
    },
    { t: 'h2', id: 'when-trade', text: 'When a trade sale is the right route' },
    {
      t: 'p',
      text: 'A trade sale is often better when the owner wants a full exit, the business is below the scale public investors prefer, or the industry is consolidating fast. A strategic buyer can pay for synergies that public markets will not pay for. The process is private, so the company can negotiate without exposing weakness to competitors.',
    },
    {
      t: 'p',
      text: 'The trade route also suits family businesses with succession questions and founders who want certainty over a last increment of price. The risk is that a single buyer has too much leverage. The solution is a short, competitive process with more than one credible bidder.',
    },
    { t: 'h2', id: 'dual-track', text: 'The third option: run both' },
    {
      t: 'p',
      text: 'Increasingly, boards prepare for both. The company builds public-company readiness — clean accounts, governance, a clear equity story and a strong management team. At the same time, it tests buyer interest privately. This is the dual track.',
    },
    {
      t: 'p',
      text: 'The dual track gives the board real leverage. A credible IPO alternative makes a buyer improve price or certainty. A credible trade offer helps the company and underwriters price the IPO realistically. It also protects against a window that closes. The cost is management time and the need to manage confidential information carefully.',
    },
    { t: 'h2', id: 'board-deciding', text: 'What the board should decide' },
    {
      t: 'ol',
      items: [
        'Define the objective first: full exit, partial liquidity, independence or growth currency.',
        'Assess readiness honestly against the standards public investors and strategic buyers apply.',
        'Model the full outcome, including fees, taxes, retention and the value of shares retained.',
        'Test the market quietly before committing to one route.',
        'Set a decision date. A board that waits for perfection usually misses the best window.',
      ],
    },
    {
      t: 'p',
      text: 'The exit route is one of the most consequential decisions a board makes. It deserves the same rigour as an acquisition. Whether you choose the public market or a private buyer, the winner is the same: preparation.',
    },
  ],
};
