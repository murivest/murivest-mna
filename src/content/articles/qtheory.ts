import type { Article } from '../types';

export const qtheory: Article = {
  slug: 'tobins-q-and-the-timing-of-a-transaction',
  title: "Tobin's q and the Timing of a Transaction",
  dek: 'When a market values capacity below its replacement cost, the arithmetic starts to argue for buying rather than building.',
  category: 'VALUATION',
  date: '2026-10-16',
  dateDisplay: '16 October 2026',
  minutes: 11,
  metaDesc:
    "Tobin's q compares market value with replacement cost. What q below one argues for, how q waves time mergers, and how to measure the ratio yourself.",
  keyPoints: [
    'q = market value divided by replacement cost.',
    'Below one, acquiring beats building; above one, building beats buying.',
    'Merger waves track valuation levels, not only credit.',
    'Nobody publishes q. It is estimated, and the estimate is an argument.',
  ],
  topics: ['tobin-q-timing', 'undervalued-buyouts', 'capm-cost-of-equity'],
  body: [
    {
      t: 'lead',
      text: 'Most transaction timing is defended with narratives. There is a ratio that defends it with arithmetic. Tobin\u2019s q compares what the market charges for a business with what it would cost to rebuild the same business, and the two numbers answer a question owners actually face: buy the capacity, or build it?',
    },
    {
      t: 'formula',
      expr: 'q&nbsp;<span class="fo">=</span> <span class="ft">Market value of the firm</span>&nbsp;<span class="fo">÷</span> <span class="ft">Replacement cost of its capital</span>',
      note: 'Introduced in the investment literature by Brainard and Tobin (1968) and formalised by Tobin (1969).',
      source: 'Tobin (1969); Brainard and Tobin (1968)',
    },
    {
      t: 'p',
      text: 'The ratio\u2019s logic is equilibrium economics. When q sits above one, the stock market values a dollar of capital above what the physical world charges to produce it, so firms should invest and issue; when q falls below one, a dollar of installed capacity sells for less than it costs to construct, and the rational response is to acquire rather than to build. The transaction market is the mechanism through which that correction happens, which is why the ratio belongs in the deal conversation and not only in the macro textbooks.',
    },
    {
      t: 'h2',
      id: 'marginal',
      text: 'Marginal q, average q, and Hayashi\u2019s bridge',
    },
    {
      t: 'p',
      text: 'The theory\u2019s precision lives in the marginal version: firms invest until the value of an extra unit of capital equals its replacement cost. What markets observe is the average, and Hayashi (1982) established the conditions, constant returns and competitive markets, under which average q carries the marginal one\u2019s information. The conditions are strong and rarely met exactly, which is the correct reason to treat any measured q as a signal rather than a switch. Signals still beat narratives: a falling q inside a sector the buyer knows is a prompt to price, not a prompt to publish a thesis.',
    },
    {
      t: 'p',
      text: 'The same frame powers the investment literature\u2019s workhorse result: investment tracks the present value of the profits new capital will earn (Abel and Blanchard, 1986). Read across to transactions, the buyer\u2019s capital expenditure decision and the acquisition decision are the same decision taken at two different prices, and the seller\u2019s decision to divest is the mirror image. Timing is about which side of the ratio is currently mispriced.',
    },
    {
      t: 'h2',
      id: 'below-one',
      text: 'q below one: the acquisition argument',
    },
    {
      t: 'p',
      text: 'A ratio below one does three things for a buyer. It prices the entry below the cost of the alternative. It usually prices intangibles, licences, permits, positions, at close to nothing, which is where they hide during cycles. And it shifts the negotiation away from forecasts: the floor is what the assets cost to recreate, a number the seller\u2019s accountant can be asked to defend.',
    },
    {
      t: 'p',
      text: 'The empirical record supports the mechanism. Shleifer and Vishny (1992) showed how liquidation values collapse exactly when whole industries are sold at once, so capacity bought at the trough is cheap precisely because the marginal buyer has disappeared; the firms that buy then are the ones with the balance sheets to hold. Maksimovic and Phillips (2001) documented that production moves from low-productivity to high-productivity owners in those windows: the reallocation is real, and the buyers who act in the trough capture it.',
    },
    {
      t: 'h2',
      id: 'waves',
      text: 'q waves and merger activity',
    },
    {
      t: 'p',
      text: 'Mergers cluster. The clustering tracks valuation levels as much as credit conditions: Rhodes-Kropf, Robinson and Viswanathan (2005) connected merger waves to periods of market over- and under-valuation of whole sectors, and Harford (2005) showed waves require an economic shock plus enough capital liquidity to act on it. The transaction lesson is symmetrical and uncomfortable for the impatient: the windows in which most deals are done are the windows in which prices are worst. Discipline means buying when the sector\u2019s q is low and selling into the wave, a pattern easier to state than to hold through a cycle, and the reason mandates that survive downturns are structured at the trough, not announced in it.',
    },
    {
      t: 'h2',
      id: 'measuring',
      text: 'Measuring q when nobody publishes it',
    },
    {
      t: 'p',
      text: 'Replacement cost is not disclosed anywhere. In practice the ratio is estimated, and the estimate is honest about its proxies: invested capital as the accounting stand-in for replacement cost, with adjustments for asset age and for intangibles the balance sheet never carried. The bands below are how the desk reads the result.',
    },
    {
      t: 'table',
      head: ['Proxy band (EV ÷ invested capital)', 'Reading', 'Transaction response'],
      rows: [
        ['Well above 1.5', 'Market prices the platform far above its parts', 'Divestiture windows; carve-outs; careful premium budgets for any buy-side work'],
        ['1.0 \u2013 1.5', 'Neutral zone; strategy decides, arithmetic does not', 'Structure and process carry the value; timing is not the argument'],
        ['0.6 \u2013 1.0', 'Capacity is cheap; trough pricing likely', 'Pre-emptive approaches; asset floors checked; funding certainty becomes the weapon'],
        ['Below 0.6', 'Distress pricing; verify obsolescence before celebrating', 'Diligence deepens on asset age and demand; the cheapness may be permanent'],
      ],
      caption: 'How a sector q proxy is read, and what each band implies for process.',
    },
    {
      t: 'callout',
      title: 'The asymmetry',
      text: 'The market prices exit options. Replacement cost prices entry. A buyer who knows both numbers knows which side of the table time is currently on.',
    },
    {
      t: 'refs',
      items: [
        'Brainard, W., and Tobin, J. (1968). \u201cPitfalls in Financial Model Building.\u201d American Economic Review 58(2): 99\u2013122.',
        'Tobin, J. (1969). \u201cA General Equilibrium Approach to Monetary Theory.\u201d Journal of Money, Credit and Banking 1(1): 15\u201329.',
        'Hayashi, F. (1982). \u201cTobin\u2019s Marginal q and Average q: A Neoclassical Interpretation.\u201d Econometrica 50(1): 213\u2013224.',
        'Abel, A., and Blanchard, O. (1986). \u201cThe Present Value of Profits and Cyclical Movements in Investment.\u201d Econometrica 54(2): 249\u2013273.',
        'Shleifer, A., and Vishny, R. (1992). \u201cLiquidation Values and Debt Capacity: A Market Equilibrium Approach.\u201d Journal of Finance 47(4): 1343\u20131366.',
        'Maksimovic, V., and Phillips, G. (2001). \u201cThe Market for Corporate Assets: Who Engages in Mergers and Asset Sales and Are There Efficiency Gains?\u201d Journal of Finance 56(6): 2019\u20132065.',
        'Rhodes-Kropf, M., Robinson, D., and Viswanathan, S. (2005). \u201cValuation Waves and Merger Activity: The Empirical Evidence.\u201d Journal of Financial Economics 77(3): 561\u2013603.',
        'Harford, J. (2005). \u201cWhat Drives Merger Waves?\u201d Journal of Financial Economics 77(3): 529\u2013560.',
        'Koller, T., Goedhart, M., and Wessels, D. (2020). Valuation: Measuring and Managing the Value of Companies, 7th ed. Wiley.',
      ],
    },
  ],
};
