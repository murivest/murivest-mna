import type { Article } from '../types';

export const buyout: Article = {
  slug: 'buying-the-undervalued-company',
  title: 'Buying the Undervalued Company: A Working Playbook',
  dek: 'Undervaluation is a screen, not a strategy. What turns a cheap price into a closed transaction, from the first ratio to the last signature.',
  category: 'VALUATION',
  date: '2026-12-10',
  dateDisplay: '10 December 2026',
  minutes: 14,
  metaDesc:
    'A working playbook for the undervalued company: the screens, the honest reasons for cheapness, the catalyst that moves control, and the structure that closes.',
  keyPoints: [
    'Cheapness is tested against three marks: replacement cost, book value with quality, and cash generation.',
    'A discount survives only if the reason for it is nameable and temporary.',
    'Control moves through a catalyst, never through patience alone.',
    'Diligence protects the discount; structure converts it into a closing.',
  ],
  topics: ['undervalued-buyouts', 'capm-cost-of-equity', 'tobin-q-timing', 'control-premiums', 'working-capital-peg'],
  body: [
    {
      t: 'lead',
      text: 'A company trading below what its assets are worth to replace is not yet a transaction. It is a hypothesis. The work is to prove the discount is real, to name the reason it exists, and to decide how control actually changes hands before another party names it first.',
    },
    {
      t: 'p',
      text: 'Every screen for undervaluation compares a market price with a value that can be defended from outside the market. Three marks matter, and they answer different objections. Replacement cost answers the buyer who could otherwise build. Book value answers the buyer who mistrusts management forecasts. Cash generation answers the buyer who intends to hold, not flip. A target that fails all three is cheap for a reason; a target that passes all three while the market looks away is where a mandate starts.',
    },
    {
      t: 'formula',
      expr: 'q&nbsp;<span class="fo">=</span> <span class="ft">Enterprise value</span>&nbsp;<span class="fo">÷</span> <span class="ft">Replacement cost</span>',
      note: 'The practical proxy for Tobin\u2019s q. Below one, the market is selling capacity for less than it would cost to build it.',
      source: 'Tobin (1969); Hayashi (1982)',
    },
    {
      t: 'formula',
      expr: '<span class="ft">Spread</span>&nbsp;<span class="fo">=</span> <span class="ft">Free cash flow yield</span>&nbsp;<span class="fo">−</span> <span class="ft">Cost of capital</span>',
      note: 'The margin of safety, stated as a number. A positive spread that survives conservative assumptions is the beginning of a bid.',
      source: 'After Graham and Dodd (1934)',
    },
    {
      t: 'h2',
      id: 'screens',
      text: 'The screen, run honestly',
    },
    {
      t: 'p',
      text: 'Screens are cheap to run and easier to fake. The discipline is to write down, for each screen, where it lies. The table below is the one we keep at the top of the model until the first counterparty conversation changes it.',
    },
    {
      t: 'table',
      head: ['Screen', 'What it detects', 'Where it lies'],
      rows: [
        [
          'Price below book, return on equity above cost of equity',
          'A business whose accounting capital earns more than the market charges for it',
          'Book values that have not absorbed losses still to come; check provisions and the age of the assets',
        ],
        [
          'Enterprise value below replacement cost',
          'Capacity that is cheaper to buy than to build, licences and permits included',
          'Capacity that is obsolete; replacement cost assumes someone still wants what the assets make',
        ],
        [
          'Free cash flow yield materially above the discount rate',
          'Cash the market prices as if it will not persist',
          'Cyclical peaks; test the yield at the trough year, not the average',
        ],
        [
          'Market value near or below liquidation value',
          'A floor under the price, set by what creditors would recover',
          'Liquidation values fall when the whole sector sells at once; Shleifer and Vishny (1992)',
        ],
      ],
      caption: 'Four screens, and the trap inside each one.',
    },
    {
      t: 'p',
      text: 'Quality gates belong inside the screen, not after it. Among cheap stocks, the accounting separates the winners from the losers: accrual quality, rising margins, and falling leverage mark the cohort that goes on to deliver, which is the core finding of Piotroski (2000). Where distress is plausible, the Altman (1968) score is run before any leverage is contemplated, because a buy-out that depends on debt has to know how close the target already is to the wire.',
    },
    {
      t: 'h2',
      id: 'why-cheap',
      text: 'Why the price is wrong: three honest reasons',
    },
    {
      t: 'p',
      text: 'A discount must have a cause, and the cause must be temporary. In practice the honest causes come in three kinds. The first is neglect: no index inclusion, no coverage, a capital structure too small for the institutions that would otherwise own it. The second is cycle: the sector is out of favour, liquidation values have fallen with it, and the market has priced the trough as permanent. The third is control: the market cannot capture the improvements a full owner could make, so it prices only what a minority shareholder can keep.',
    },
    {
      t: 'p',
      text: 'Each reason carries its own trap. Neglect can persist for a decade. Cycles repeat, but not on a schedule. And the control discount is only recoverable by someone who can actually change the company, which is why the buyer list for an undervalued target is short and specific. The cause of the discount decides who the counterparty is. That sentence is most of the strategy.',
    },
    {
      t: 'callout',
      title: 'The discipline',
      text: 'If the reason for cheapness cannot be written in one sentence, and its end cannot be dated, the discount is not undervaluation. It is the price.',
    },
    {
      t: 'h2',
      id: 'catalyst',
      text: 'The catalyst: how control actually moves',
    },
    {
      t: 'p',
      text: 'Undervaluation drifts. It does not convert. Conversion needs a mechanism, and the mechanism is chosen before the approach, not after. The standard routes:',
    },
    {
      t: 'ul',
      items: [
        'Stake building, then a private approach. Quiet, reversible, and constrained by disclosure thresholds that bite earlier than buyers expect.',
        'A tender offer direct to shareholders. Fast and public; premia in the classic tender-offer record run materially above negotiated premia, because the board is not in the room.',
        'A statutory merger put to a shareholder vote. Slower, but it produces a decision no one can re-trade, and it suits targets with concentrated ownership.',
        'A proxy contest followed by a sale. The slowest route, reserved for boards that have declined a full price twice.',
        'A bilateral negotiation with a motivated seller. Where a regulator, a creditor or a calendar forces timing, pre-emption beats any auction; the market\u2019s assumption of a forced sale is usually wrong, and the prepared party is the one still standing.',
      ],
    },
    {
      t: 'p',
      text: 'The public-goods problem explains why patient minority positions rarely collect: a shareholder who tenders captures the premium only if enough others do, and no one wants to pay for information others will free-ride on, which is the structure Grossman and Hart (1980) gave the takeover market. Offers therefore work through threats of dilution, through high initial ownership, or through a board that has decided to run a process. None of these can be improvised.',
    },
    {
      t: 'p',
      text: 'The premium itself is a budget, not a negotiation reflex. Block premia vary widely with jurisdiction and enforceability; the cross-country evidence assembled by Dyck and Zingales (2004) averages close to fourteen percent of equity value, with a range running from near one to roughly sixty-five. A bid sets its ceiling from the value the buyer can actually create, and walks before the ceiling becomes the price.',
    },
    {
      t: 'formula',
      expr: '<span class="ft">Value created</span>&nbsp;<span class="fo">=</span> <span class="ft">Synergies</span>&nbsp;<span class="fo">−</span> <span class="ft">Premium paid</span>&nbsp;<span class="fo">−</span> <span class="ft">Cost to integrate</span>',
      note: 'The equation a bid must survive. If the answer is negative at the ceiling premium, the bid is a donation.',
      source: 'The standard deal arithmetic',
    },
    {
      t: 'h2',
      id: 'diligence',
      text: 'Diligence that protects the discount',
    },
    {
      t: 'p',
      text: 'In an undervalued situation, diligence has one job: to prove the discount is not the market being right. The findings that matter are the ones with numbers attached, and the numbers flow straight into the model. Earnings quality first, because a cheap multiple of overstated earnings is expensive. Working capital second, because a peg set carelessly returns the discount through the closing adjustment. Debt-like items third: a balance sheet hides more obligations than it shows, and every one found late is paid for by the buyer alone.',
    },
    {
      t: 'p',
      text: 'The hubris trap is documented, not hypothetical: the dominant acquirers in unsuccessful takeovers tend to be the ones who outbid themselves, which is Roll\u2019s (1986) hubris hypothesis in its plain form. The defence is procedural. Write the walk-away price before the first call. Price the synergies conservatively, and let the seller disprove the conservatism. Keep the financing qualification ahead of the headline number, because a bid that cannot fund is a rumour with a letterhead.',
    },
    {
      t: 'h2',
      id: 'structure',
      text: 'Structure: paying with certainty',
    },
    {
      t: 'p',
      text: 'Against a discounted price, certainty is currency. Cash at close beats paper. A short, evidenced financing path beats a conditional one. Conditions precedent are enumerated, not described. Earn-outs appear only where a genuine information gap exists that diligence cannot close, and then with measurement terms tight enough that both sides can compute the outcome. None of this is generosity. Each term is priced into the headline number, and the counterparty knows it.',
    },
    {
      t: 'p',
      text: 'Where the buyer\u2019s funding mix includes debt, the covenant room is negotiated before the price is agreed, not after; a structure that leaves the combined business one covenant away from default has not bought a discount, it has bought a countdown. Where the seller retains paper or a minority position, the exit rights of that position are drafted at signing, because a minority stake with no exit is a dispute scheduled in advance.',
    },
    {
      t: 'h2',
      id: 'close',
      text: 'The close',
    },
    {
      t: 'p',
      text: 'Signing-to-close is where discounted transactions die. Regulatory filings are prepared in parallel with the negotiation, not after it. Integration planning starts before signature. The first hundred days are budgeted with the same care as the purchase price, because the cost to integrate term in the equation above is not a footnote; it is where discounts are quietly repaid. The transaction ends when the value created line is positive on evidence. Everything before that is positioning.',
    },
    {
      t: 'callout',
      title: 'The test',
      text: 'Cheap is a starting point. The transaction is the means of being paid for being right, and being right includes the timing, the structure and the integration, not only the price.',
    },
    {
      t: 'refs',
      items: [
        'Graham, B., and Dodd, D. (1934). Security Analysis. McGraw-Hill.',
        'Tobin, J. (1969). \u201cA General Equilibrium Approach to Monetary Theory.\u201d Journal of Money, Credit and Banking 1(1): 15\u201329.',
        'Hayashi, F. (1982). \u201cTobin\u2019s Marginal q and Average q: A Neoclassical Interpretation.\u201d Econometrica 50(1): 213\u2013224.',
        'Piotroski, J. (2000). \u201cValue Investing: The Use of Historical Financial Statement Information to Separate Winners from Losers.\u201d Journal of Accounting Research 38 (Supplement).',
        'Altman, E. (1968). \u201cFinancial Ratios, Discriminant Analysis and the Prediction of Corporate Bankruptcy.\u201d Journal of Finance 23(4): 589\u2013609.',
        'Shleifer, A., and Vishny, R. (1992). \u201cLiquidation Values and Debt Capacity: A Market Equilibrium Approach.\u201d Journal of Finance 47(4): 1343\u20131366.',
        'Grossman, S., and Hart, O. (1980). \u201cTakeover Bids, the Free-Rider Problem, and the Theory of the Corporation.\u201d Bell Journal of Economics 11(1): 42\u201364.',
        'Dyck, A., and Zingales, L. (2004). \u201cPrivate Benefits of Control: An International Comparison.\u201d Journal of Finance 59(2): 537\u2013600.',
        'Roll, R. (1986). \u201cThe Hubris Hypothesis of Corporate Takeovers.\u201d Journal of Business 59(2): 197\u2013216.',
        'Rhodes-Kropf, M., Robinson, D., and Viswanathan, S. (2005). \u201cValuation Waves and Merger Activity: The Empirical Evidence.\u201d Journal of Financial Economics 77(3): 561\u2013603.',
        'Koller, T., Goedhart, M., and Wessels, D. (2020). Valuation: Measuring and Managing the Value of Companies, 7th ed. Wiley.',
        'Penman, S. (2013). Financial Statement Analysis and Security Valuation, 5th ed. McGraw-Hill.',
      ],
    },
  ],
};
