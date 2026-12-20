import type { Article } from '../types';

export const venture: Article = {
  slug: 'venture-backed-exits-what-the-cycle-teaches',
  title: 'Venture-Backed Exits: What the Cycle Teaches',
  dek: 'For a founder and its early backers, the exit is the product. The cycle decides when it ships, and the contract decides who gets paid.',
  category: 'CAPITAL',
  date: '2026-08-19',
  dateDisplay: '19 August 2026',
  minutes: 13,
  metaDesc:
    'Venture-backed exits run on the cycle: public markets set the window, contracts set the waterfall, and the diligence is the cap table. What a sale must prove.',
  keyPoints: [
    'Exit windows open and close with public markets; fundraising follows the same clock.',
    'The term-sheet machinery, preferences, board seats, staged money, is priced control.',
    'The waterfall arithmetic decides the founder\u2019s outcome before any negotiation starts.',
    'In a young company, the diligence is the cap table.',
  ],
  topics: ['venture-cycles-exits', 'jv-vs-ma', 'control-premiums'],
  body: [
    {
      t: 'lead',
      text: 'The firm does not invest, and does not place equity. That boundary is precisely why the exit side of venture-backed companies is transaction work like any other: control changes hands, a counterparty must be qualified, a contract must be priced, and the process must close. What differs is the machinery the capital already in the building imposes on every sale.',
    },
    {
      t: 'h2',
      id: 'cycle',
      text: 'The cycle sets the window',
    },
    {
      t: 'p',
      text: 'Venture activity moves with public markets. Gompers, Kovner, Lerner and Scharfstein (2008) tied investment rates to public-market valuations and first-day returns: when the window above the venture market opens, money flows in and valuations follow; when it closes, financing rounds stretch, down rounds appear, and exits queue. Gompers (1995) showed why the pressure is tolerable inside the portfolio: capital is staged, tranche by tranche, against milestones, so an investor can wait at a cost a founder can feel.',
    },
    {
      t: 'p',
      text: 'For a sale process, the cycle is therefore not background colour. It decides who has time. In a closed window, strategic buyers gain leverage over the process and the preference stack gains leverage over the founder. In an open window, an auction can be run in both senses of the word. Sequencing the sale against the cycle, and against the fund\u2019s own portfolio clock, is the first structural decision of the mandate.',
    },
    {
      t: 'h2',
      id: 'contract',
      text: 'The contract as written',
    },
    {
      t: 'p',
      text: 'What venture term sheets actually contain was measured, not guessed, by Kaplan and Str\u00f6mberg (2003): liquidation preferences cluster near one times the investment, redeemable and participating forms appear where risk is highest, and cash-flow rights, board rights and voting rights move together in ways the standard models predicted and standard practice confirmed. Sahlman (1990) laid out the architecture earlier: convertible securities, concentrated board control, and compensation that keeps founders owning a large share of their own upside.',
    },
    {
      t: 'p',
      text: 'None of that is decoration. Each instrument is priced control, and each has a price at exit. The preference stack converts the buyer\u2019s headline number into a distribution; the protective provisions convert the board\u2019s approval into a veto; the staged conversion terms decide whether a sale at price X is a success or a marking-time event. Reading the cap table\u2019s contracts before approaching any counterparty is not diligence hygiene. It is the valuation.',
    },
    {
      t: 'h2',
      id: 'control',
      text: 'Control that moves with performance',
    },
    {
      t: 'p',
      text: 'The theory behind the machinery is Aghion and Bolton (1992): control is allocated contingently, moving to the funder when performance disappoints and staying with the founder when it does not. A founder negotiating from strength holds different rights from the same founder after a missed tranche, and an acquirer reading the documents can tell which state the company is in. Sellers are sometimes surprised that buyers read these clauses more carefully than the growth deck. Buyers know the state of control is in the paperwork.',
    },
    {
      t: 'h2',
      id: 'waterfall',
      text: 'The waterfall, computed honestly',
    },
    {
      t: 'formula',
      expr: '<span class="ft">Common proceeds</span>&nbsp;<span class="fo">=</span> max(0,&nbsp;<span class="ft">Exit value</span>&nbsp;<span class="fo">−</span> <span class="ft">Preference stack</span>)',
      note: 'One-times, non-participating preference, the modal form. Participation and multiples change the arithmetic, never the direction.',
      source: 'After Kaplan and Str\u00f6mberg (2003)',
    },
    {
      t: 'table',
      head: ['Exit value', 'Preference of 40, 1\u00d7 non-part.', 'What the founder team keeps'],
      rows: [
        ['30', 'All 30 to preferred', 'Nothing; the round marked time, and the option pool paid out little'],
        ['100', '40 to preferred; 60 split pro rata', 'A founder pool of 20% keeps 12: the sale is real but half of one round\u2019s money went out first'],
        ['400', '40 to preferred, or convert at 20%: preferred converts', 'Conversion beats preference; everyone pro rata; this is the line every negotiation hunts for'],
      ],
      caption: 'Three exits, one cap table. The conversion decision decides which column applies.',
    },
    {
      t: 'p',
      text: 'Two quiet terms move the outcome more than the headline preference. The option pool top-up, demanded pre-money, dilutes the founder team before the round\u2019s price is set; and participation rights, a preference paid and then a share of the remainder, quietly double-charge the common holders in mid-range exits. Both are computable in advance. Both should be, by the founder, before the process starts rather than inside it.',
    },
    {
      t: 'h2',
      id: 'process',
      text: 'The sale process: what must be proven',
    },
    {
      t: 'ul',
      items: [
        'Cap-table cleanliness: assignments of every IP asset to the company, no founder-side disputes, consents from every prior financier, and conversion mechanics that can be modelled by a stranger in an afternoon.',
        'Change-of-control coverage: customer and partner contracts read clause by clause, because a young company\u2019s revenue is often one counter-consent away from a discount.',
        'Buyer qualification: strategic buyers pay in synergy currency and integration risk; financial buyers pay in structure. The waterfall runs under both.',
        'A preference-aware negotiating position: the seller\u2019s side knows the per-scenario outcomes in the table above before the first indication, so headline numbers are translated on the spot.',
        'Timeline honesty: staged financing gives the counterparty patience the seller\u2019s runway may not have. The runway is priced like any other condition.',
      ],
    },
    {
      t: 'callout',
      title: 'The rule',
      text: 'In a young company, the diligence is the cap table. Everything else is a forecast, and forecasts are negotiated. Contracts are enforced.',
    },
    {
      t: 'refs',
      items: [
        'Sahlman, W. (1990). \u201cThe Structure and Governance of Venture-Capital Organizations.\u201d Journal of Financial Economics 27(2): 473\u2013521.',
        'Gompers, P. (1995). \u201cOptimal Investment, Monitoring, and the Staging of Venture Capital.\u201d Journal of Finance 50(5): 1461\u20131489.',
        'Kaplan, S., and Str\u00f6mberg, P. (2003). \u201cFinancial Contracting Theory Meets the Real World: An Empirical Analysis of Venture Capital Contracts.\u201d Review of Economic Studies 70(2): 281\u2013315.',
        'Aghion, P., and Bolton, P. (1992). \u201cAn Incomplete Contracts Approach to Financial Contracting.\u201d Review of Economic Studies 59(3): 473\u2013494.',
        'Gompers, P., Kovner, A., Lerner, J., and Scharfstein, D. (2008). \u201cVenture Capital Investment Cycles: The Impact of Public Markets.\u201d Journal of Financial Economics 87(1): 1\u201323.',
        'Cochrane, J. (2005). \u201cThe Risk and Return of Venture Capital.\u201d Journal of Financial Economics 75(1): 3\u201352.',
        'Smith, C., and Warner, J. (1979). \u201cOn Financial Contracting: An Analysis of Bond Covenants.\u201d Journal of Financial Economics 7(2): 117\u2013161.',
      ],
    },
  ],
};
