import type { Article } from '../types';

export const diligence: Article = {
  slug: 'diligence-that-prices-risk',
  title: 'Diligence That Prices Risk, Not Just Finds It',
  dek: 'Diligence reports describe risk. Transactions need a price. The distance between the two is where value quietly leaves the building.',
  category: 'DEAL PROCESS',
  date: '2026-05-14',
  dateDisplay: '14 May 2026',
  minutes: 12,
  metaDesc:
    'Diligence reports describe risk; transactions need a price. Quality of earnings, the working capital peg, indemnity design and the finding-to-number step.',
  keyPoints: [
    'Every finding leaves the room as one of four things: price, indemnity, condition, or acceptance.',
    'The quality-of-earnings ladder is where the multiple is actually set.',
    'The working capital peg is the most litigated paragraph in the contract.',
    'An orphan risk, one allocated to nobody, is a decision nobody made.',
  ],
  topics: ['diligence-pricing', 'working-capital-peg', 'capm-cost-of-equity'],
  body: [
    {
      t: 'lead',
      text: 'The information problem in a transaction is a century old and not solved by effort alone. The seller knows more than the buyer, and the market punishes exactly that gap: Akerlof (1970) showed how markets for goods of uncertain quality collapse toward the average, and Myers and Majluf (1984) carried the same logic into corporate finance, where the party holding private information is priced as if it holds the worst version of it. Diligence exists to close the gap. Pricing discipline exists to survive what diligence cannot close.',
    },
    {
      t: 'h2',
      id: 'earnings',
      text: 'Quality of earnings: the adjustments ladder',
    },
    {
      t: 'p',
      text: 'The reported EBITDA is a proposal. The adjusted EBITDA is a negotiation. Between them stands a ladder of adjustments, each of which has a price consequence at the multiple, and each of which deserves the same scepticism the seller applies to the buyer\u2019s discount rate. One-off costs that recur annually are not one-off. Run-rate revenue that depends on a contract\u2019s renewal is not run-rate. Pro-forma synergies, the savings that appear only after the buyer spends money, are the seller\u2019s generosity with the buyer\u2019s wallet, and they are excluded from the base multiple by discipline, not by habit.',
    },
    {
      t: 'p',
      text: 'The accounting-quality frame matters because valuation ultimately rests on the earnings the business can sustain. Penman (2013) built the discipline: separate operating from financing, isolate accruals that forecast poorly, and treat sustainability, not size, as the quality test. Ohlson (1995) supplies the valuation frame beneath it: value equals book value plus the present value of abnormal earnings, which turns the quality question into arithmetic, since a euro of overstated earnings capitalises into overstated value at the same multiple as a real one.',
    },
    {
      t: 'formula',
      expr: 'V<sub>0</sub>&nbsp;<span class="fo">=</span> BV<sub>0</sub>&nbsp;<span class="fo">+</span> \u03a3&nbsp;<span class="ft">(R<sub>t</sub> \u2212 k)\u00b7BV<sub>t\u22121</sub></span>&nbsp;<span class="fo">÷</span> (1\u00a0<span class="fo">+</span>&nbsp;k)<sup>t</sup>',
      note: 'The residual income model: value is book value plus discounted abnormal earnings. Overstated returns enter the sum directly.',
      source: 'Ohlson (1995)',
    },
    {
      t: 'h2',
      id: 'peg',
      text: 'The working capital peg',
    },
    {
      t: 'formula',
      expr: '\u0394WC&nbsp;<span class="fo">=</span> <span class="ft">WC at close</span>&nbsp;<span class="fo">−</span> <span class="ft">WC peg</span>',
      note: 'The cash settlement at completion for the difference between actual and target working capital. Small on paper; decisive in practice.',
      source: 'Standard completion-accounts mechanics',
    },
    {
      t: 'p',
      text: 'The peg is set from a normalised period, usually a trailing twelve-month average adjusted for known seasonality, and the definition of debt-like items rides alongside it. The paragraph is litigated because it is the last place cash moves without a headline number: an under-funded peg is a price reduction the buyer discovers at completion, and an over-funded one is a gift in the other direction. The definition of debt-like items matters as much as the peg itself, because every obligation the definition sweeps into debt comes out of the equity price.',
    },
    {
      t: 'h2',
      id: 'contracting',
      text: 'Contracting the findings',
    },
    {
      t: 'p',
      text: 'Findings become contract terms through four channels, and diligence that does not sort its output into them has not finished. Price: the adjustment is made before signing. Indemnity: the seller carries the item, within negotiated caps, baskets and survival periods, or through a warranties-and-indemnities policy where the market for one exists and the price of the premium beats the escrow it replaces. Condition: closing requires the item to be resolved, which converts diligence into leverage with a deadline. Acceptance: the risk is priced implicitly and carried; a legitimate outcome when the number is known and small, a failure of process when nobody made the choice.',
    },
    {
      t: 'p',
      text: 'Covenants belong in the same conversation. Smith and Warner (1979) established the frame decades ago: contractual restrictions exist to price and control the agency costs between the holder of money and the user of money. A buyer\u2019s covenants, and the seller\u2019s covenants in the interim period, are the same instruments with the polarity reversed: each restriction is priced, each priced restriction protects value, and a covenant neither side can justify is noise that will be renegotiated at the worst possible moment.',
    },
    {
      t: 'h2',
      id: 'escalation',
      text: 'From finding to number',
    },
    {
      t: 'p',
      text: 'The escalation discipline is procedural and unforgiving. Every finding is quantified, the quantification is owned by a named person, and the allocation is decided before signing, in writing, against the four channels above. Nothing stays in a report. The instrument most often cited as the failure mode is the material adverse change clause nobody tested: drafted in generalities, discovered in the only week it will ever be used, and construed against the drafter. Clauses that matter are drafted as if they will be read by a judge, because on the schedule that matters, they are.',
    },
    {
      t: 'callout',
      title: 'The rule',
      text: 'A diligence finding without a number is a rumour. A number without an allocation is a decision nobody made. The report is finished when every line has one of the two.',
    },
    {
      t: 'refs',
      items: [
        'Akerlof, G. (1970). \u201cThe Market for \u2018Lemons\u2019: Quality Uncertainty and the Market Mechanism.\u201d Quarterly Journal of Economics 84(3): 488\u2013500.',
        'Myers, S., and Majluf, N. (1984). \u201cCorporate Financing and Investment Decisions When Firms Have Information That Investors Do Not Have.\u201d Journal of Financial Economics 13(2): 187\u2013221.',
        'Penman, S. (2013). Financial Statement Analysis and Security Valuation, 5th ed. McGraw-Hill.',
        'Ohlson, J. (1995). \u201cEarnings, Book Values, and Dividends in Equity Valuation.\u201d Contemporary Accounting Research 11(2): 661\u2013687.',
        'Smith, C., and Warner, J. (1979). \u201cOn Financial Contracting: An Analysis of Bond Covenants.\u201d Journal of Financial Economics 7(2): 117\u2013161.',
        'Jensen, M., and Meckling, W. (1976). \u201cTheory of the Firm: Managerial Behavior, Agency Costs and Ownership Structure.\u201d Journal of Financial Economics 3(4): 305\u2013360.',
        'Kaplan, S. (1989). \u201cThe Effects of Management Buyouts on Operating Performance and Value.\u201d Journal of Financial Economics 24(2): 217\u2013254.',
      ],
    },
  ],
};
