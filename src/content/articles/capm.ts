import type { Article } from '../types';

export const capm: Article = {
  slug: 'capm-in-the-deal-room',
  title: 'CAPM in the Deal Room: Pricing the Cost of Equity',
  dek: 'The model is simple and wrong in ways everyone can name. In a negotiation, that makes it more useful, not less.',
  category: 'VALUATION',
  date: '2026-11-24',
  dateDisplay: '24 November 2026',
  minutes: 12,
  metaDesc:
    'CAPM is simple and wrong in nameable ways. How the cost of equity is built, betas are made honest for private targets, and the rate becomes a price argument.',
  keyPoints: [
    'The equation has three levers; two of them are opinions.',
    'Betas from comparables are unlevered, relevered, and then argued about.',
    'Factor models are cross-checks, not replacements.',
    'The discount-rate discussion is a risk-allocation discussion in disguise.',
  ],
  topics: ['capm-cost-of-equity', 'undervalued-buyouts', 'diligence-pricing'],
  body: [
    {
      t: 'lead',
      text: 'Every price in a transaction is a discount rate in disguise. Change the cost of equity by two points and the valuation moves by a third; move it inside the counterparty\u2019s range and the deal exists. That is why the fifty-year-old equation below still sits at the centre of the room, whatever the textbooks now concede about its defects.',
    },
    {
      t: 'formula',
      expr: 'E(R<sub>i</sub>)&nbsp;<span class="fo">=</span> R<sub>f</sub>&nbsp;<span class="fo">+</span> \u03b2<sub>i</sub>(E(R<sub>m</sub>)&nbsp;<span class="fo">−</span> R<sub>f</sub>)',
      note: 'The capital asset pricing model. Expected return equals the risk-free rate plus beta times the equity risk premium.',
      source: 'Sharpe (1964); Lintner (1965); Mossin (1966)',
    },
    {
      t: 'p',
      text: 'Three inputs, three conversations. The risk-free rate is the only lever anyone pretends is objective, and even it involves a maturity choice. The equity risk premium is a survey, a history, or an argument. Beta is an estimate from comparable companies whose capital structures, businesses and trading liquidity do not match the target. None of these facts distresses a practitioner. The model\u2019s job is not to be true; it is to make each assumption explicit, so that the disagreement moves to where it can be settled with evidence.',
    },
    {
      t: 'h2',
      id: 'beta',
      text: 'Beta: from the market to the mandate',
    },
    {
      t: 'p',
      text: 'A listed comparable returns a raw beta that is wrong twice over. It is levered by that company\u2019s capital structure, and it is measured through thin, irregular trading that biases it toward zero. The corrections are mechanical and then the argument starts.',
    },
    {
      t: 'formula',
      expr: '\u03b2<sub>L</sub>&nbsp;<span class="fo">=</span> \u03b2<sub>U</sub>&nbsp;<span class="fo">×</span> [1&nbsp;<span class="fo">+</span> (1&nbsp;<span class="fo">−</span> t)(D/E)]',
      note: 'The Hamada relation: relevering beta from the comparable\u2019s gearing to the target\u2019s intended structure.',
      source: 'Hamada (1972)',
    },
    {
      t: 'formula',
      expr: '\u03b2&nbsp;<span class="fo">=</span> <span class="ft">Cov(R<sub>i</sub>, R<sub>m</sub>)</span>&nbsp;<span class="fo">÷</span> <span class="ft">Var(R<sub>m</sub>)</span>',
      note: 'The definition behind every estimate. Infrequent trading suppresses both terms; trade-to-trade corrections exist.',
      source: 'Dimson (1979)',
    },
    {
      t: 'p',
      text: 'Two further corrections are routine. Betas regress toward one over time, which compresses extreme estimates even when nothing in the business has changed; the tendency was documented by Blume (1975) and is why an outlier beta is treated as a typo until proven otherwise. And for private targets, beta is never measured at all. The practitioner builds the rate from the ground up: a base rate for a small, illiquid, owner-managed business, adjusted for industry and for the specific risks diligence actually found. Each line of that build-up is negotiable, which is precisely the point. The Koller, Goedhart and Wessels (2020) treatment remains the cleanest statement of how this is done without the arithmetic drifting into folklore.',
    },
    {
      t: 'h2',
      id: 'factors',
      text: 'What the factor models add',
    },
    {
      t: 'p',
      text: 'The empirical record broke CAPM\u2019s monopoly a generation ago. Size and book-to-market explain cross-sections of expected returns that beta alone misses, which is the finding of Fama and French (1992), formalised into the three-factor model a year later (Fama and French, 1993). A rigorous cost of equity therefore never rests on a single-factor estimate: the three-factor output is computed alongside, and the spread between the two is examined until it is understood. Where the spread is wide, one of the models is wrong about the target, and the diligence file usually says which.',
    },
    {
      t: 'p',
      text: 'The deeper critique stands beneath all of it: the market portfolio the model requires is unobservable, so the theory can never be tested cleanly (Roll, 1977). Practitioners absorbed that decades ago. CAPM is used the way engineers use simplified beam equations, as a load-bearing approximation whose failure modes are known and compensated.',
    },
    {
      t: 'h2',
      id: 'wacc',
      text: 'WACC, and the price conversation',
    },
    {
      t: 'formula',
      expr: '<span class="ft">WACC</span>&nbsp;<span class="fo">=</span> (E/V)\u00b7k<sub>e</sub>&nbsp;<span class="fo">+</span> (D/V)\u00b7k<sub>d</sub>(1&nbsp;<span class="fo">−</span> t)',
      note: 'The blended rate a cash flow is discounted at. The weights are targets, not history.',
      source: 'After Modigliani and Miller (1958)',
    },
    {
      t: 'p',
      text: 'Modigliani and Miller (1958) supplied the frame that makes this useful: in a world without frictions, value is unaffected by structure. Everything that moves the blended rate in the real world, tax shields, distress costs, covenants, is a friction, and frictions are arguable. When two parties argue about the discount rate, they are arguing about who carries which friction. The negotiation that looks like a debate over the equity risk premium is, in substance, an allocation of risk between buyer and seller. Naming that openly is worth more than another decimal place on beta.',
    },
    {
      t: 'h2',
      id: 'use',
      text: 'Where we use it, and where we do not',
    },
    {
      t: 'ul',
      items: [
        'As a price test: the discount rate turns a DCF into a number the market can be compared against, and the implied growth rate at the market price is the check that catches fantasy.',
        'As a negotiation instrument: each input is documented, sourced, and defended, so the counterparty argues inputs rather than arithmetic.',
        'As a discipline on leverage: the relevered beta and the covenant room move together, and the model shows the price of moving either.',
        'Not as a substitute for the market: where comparable transactions or trading multiples exist, they are the evidence and the model is the explanation.',
      ],
    },
    {
      t: 'callout',
      title: 'The rule',
      text: 'A discount rate is an opinion about risk. The professional requirement is not precision. It is that the opinion be written down, with its owner and its evidence attached.',
    },
    {
      t: 'refs',
      items: [
        'Sharpe, W. F. (1964). \u201cCapital Asset Prices: A Theory of Market Equilibrium under Conditions of Risk.\u201d Journal of Finance 19(3): 425\u2013442.',
        'Lintner, J. (1965). \u201cThe Valuation of Risk Assets and the Selection of Risky Investments in Stock Portfolios and Capital Budgets.\u201d Review of Economics and Statistics 47(1): 13\u201337.',
        'Mossin, J. (1966). \u201cEquilibrium in a Capital Asset Market.\u201d Econometrica 34(4): 768\u2013783.',
        'Black, F., Jensen, M., and Scholes, M. (1972). \u201cThe Capital Asset Pricing Model: Some Empirical Tests.\u201d In Studies in the Theory of Capital Markets. Praeger.',
        'Fama, E., and French, K. (1992). \u201cThe Cross-Section of Expected Stock Returns.\u201d Journal of Finance 47(2): 427\u2013465.',
        'Fama, E., and French, K. (1993). \u201cCommon Risk Factors in the Returns on Stocks and Bonds.\u201d Journal of Financial Economics 33(1): 3\u201356.',
        'Roll, R. (1977). \u201cA Critique of the Asset Pricing Theory\u2019s Tests.\u201d Journal of Financial Economics 4(2): 129\u2013176.',
        'Hamada, R. (1972). \u201cThe Effect of the Firm\u2019s Capital Structure on the Systematic Risk of Common Stocks.\u201d Journal of Finance 27(2): 435\u2013452.',
        'Dimson, E. (1979). \u201cRisk Measurement When Shares Are Subject to Infrequent Trading.\u201d Journal of Financial Economics 7(2): 197\u2013226.',
        'Blume, M. (1975). \u201cBetas and Their Regression Tendencies.\u201d Journal of Finance 30(3): 785\u2013795.',
        'Modigliani, F., and Miller, M. (1958). \u201cThe Cost of Capital, Corporation Finance and the Theory of Investment.\u201d American Economic Review 48(3): 261\u2013297.',
        'Koller, T., Goedhart, M., and Wessels, D. (2020). Valuation: Measuring and Managing the Value of Companies, 7th ed. Wiley.',
      ],
    },
  ],
};
