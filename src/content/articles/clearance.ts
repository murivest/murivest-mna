import type { Article } from '../types';

export const clearance: Article = {
  slug: 'the-clearance-ledger',
  title: 'The Clearance Ledger: Filings That Set the Timetable',
  dek: 'Regulators set the timetable, parties set the quality. Competition notifications, foreign-investment screening and sector consents, and what each one does to price.',
  category: 'REGULATION',
  date: '2026-06-30',
  dateDisplay: '30 June 2026',
  minutes: 11,
  metaDesc:
    'Regulators set the timetable. Competition notifications, foreign-investment screening, sector consents, and how a filing prepared properly becomes leverage.',
  keyPoints: [
    'Notification thresholds and review clocks are statutory, not negotiable.',
    'Standstill obligations make early integration the most expensive mistake in the file.',
    'Foreign-investment screening now runs parallel to competition review in most mid-market transactions.',
    'A filing prepared properly the first time is leverage; one prepared twice is a confession.',
  ],
  topics: ['clearance-timetable', 'jv-vs-ma'],
  body: [
    {
      t: 'lead',
      text: 'Every transaction has two timetables. The commercial one belongs to the parties. The other belongs to the regulators, and it does not care about the calendar of either side. Managing the second timetable well is one of the few free sources of leverage in a deal: a filing that is complete and defensible the first time moves the process; a filing that returns with questions moves the price.',
    },
    {
      t: 'h2',
      id: 'competition',
      text: 'Competition notification: thresholds and phases',
    },
    {
      t: 'p',
      text: 'Merger control is threshold-based, and the thresholds are mechanical. A filing obligation usually turns on turnover or share tests, not on the size of the target alone, which is why small acquisitions inside large groups still require filings in the places where the combined group earns its money. The regimes most transactions meet first:',
    },
    {
      t: 'ul',
      items: [
        'The Hart-Scott-Rodino Act of 1976 (15 U.S.C. \u00a7 18a) requires pre-merger notification for transactions above a threshold that adjusts annually, with an initial thirty-day waiting period before closing.',
        'Council Regulation (EC) No 139/2004, the EU Merger Regulation, requires notification where combined worldwide turnover exceeds \u20ac5 billion and each of at least two parties achieves more than \u20ac250 million of EU-wide turnover, with a Phase I review of twenty-five working days and a Phase II ending within ninety.',
        'National regimes with their own tests and clocks apply in parallel where local turnover crosses local thresholds; the filing map is drawn before the signing timetable is agreed, not after.',
      ],
    },
    {
      t: 'p',
      text: 'Article 7 of the EU Merger Regulation is the rule that changes behaviour: standstill. Closing before clearance, or integrating ahead of it, risks fines of up to ten percent of worldwide turnover for gun-jumping. The equivalent discipline exists in most regimes. The commercial consequence is simple: anything that must not happen before clearance must also not begin to happen, and the integration planning that starts before signature stays planning until the decision letter arrives.',
    },
    {
      t: 'h2',
      id: 'screening',
      text: 'Foreign-investment screening: the second clock',
    },
    {
      t: 'p',
      text: 'A generation of filings now runs alongside merger control. The Foreign Investment Risk Review Modernization Act of 2018 (Public Law 115-232) expanded the Committee on Foreign Investment to cover critical technology, sensitive data and real estate near sensitive facilities, with mandatory declarations for specified transactions; review runs forty-five days with an extension available, under regulations at 31 C.F.R. Part 800. The National Security and Investment Act 2021 introduced a parallel screening regime with mandatory notification for defined sectors and power to call in completed transactions for years after the event. The practical shift is that nationality, technology and data geography, not deal size, now decide whether a second clock starts.',
    },
    {
      t: 'h2',
      id: 'sector',
      text: 'Sector consents and the double-consent problem',
    },
    {
      t: 'p',
      text: 'Regulated industries add a third layer. Deposit-taking, insurance, telecommunications, healthcare facilities and energy assets each carry ownership, fit-and-proper or licence-transfer approvals with their own information demands. The sequencing question, competition first or sector consent first, is decided jurisdiction by jurisdiction, and the answer shapes the conditions-precedent list more than anything else in the contract. Where two approvals interact, the filing order is itself a negotiation with the regulators, and it is won with process design rather than correspondence.',
    },
    {
      t: 'table',
      head: ['Regime', 'Instrument', 'First review', 'Standstill'],
      rows: [
        ['Merger control (federal, US)', 'HSR Act, 15 U.S.C. \u00a7 18a', '30-day waiting period', 'Waiting period before closing'],
        ['Merger control (EU)', 'Regulation 139/2004, Arts. 4, 7, 10', '25 working days (Phase I)', 'Art. 7: closing and integration suspended until clearance'],
        ['Foreign-investment screening (US)', 'FIRRMA, Pub. L. 115-232; 31 C.F.R. Part 800', '45-day review, extension available', 'Filing to clearance for notified transactions'],
        ['Foreign-investment screening (UK)', 'National Security and Investment Act 2021', 'Statutory initial period measured in weeks', 'Mandatory-notification deals: approval required; call-in extends years back'],
      ],
      caption: 'The four clocks most mid-market cross-border transactions meet. The long-stop date is negotiated after this table is filled in.',
    },
    {
      t: 'h2',
      id: 'price',
      text: 'What clearance does to price',
    },
    {
      t: 'p',
      text: 'Regulatory risk prices in three ways. The conditions-precedent list allocates the risk of refusal and the cost of remedies. The long-stop date converts regulatory delay into a termination right, which is a price term whenever the market can move during the wait. And remedy design, divestiture commitments, hold-separate arrangements, behavioural undertakings, changes what is actually being bought: a buyer who has drafted the remedy package before the Phase I clock runs is negotiating with the regulator from preparation, which is the only position that holds value in a Phase II.',
    },
    {
      t: 'callout',
      title: 'The filing-first principle',
      text: 'A competition notification prepared badly costs more than the fee for preparing it. It costs the leverage. Preparation is the price of the timetable the parties do not control.',
    },
    {
      t: 'refs',
      items: [
        'Hart-Scott-Rodino Antitrust Improvements Act of 1976, 15 U.S.C. \u00a7 18a.',
        'Council Regulation (EC) No 139/2004 on the control of concentrations between undertakings (EU Merger Regulation), Articles 4, 7, 10 and 14.',
        'Commission Consolidated Jurisdictional Notice under Council Regulation (EC) No 139/2004 (OJ C 95, 16.4.2008).',
        'Foreign Investment Risk Review Modernization Act of 2018, Public Law 115-232.',
        'Regulations Pertaining to Certain Transactions by Foreign Persons, 31 C.F.R. Part 800.',
        'National Security and Investment Act 2021 (UK).',
        'OECD, Merger Control and Foreign Subsidies: Selected Policy Considerations (2023).',
      ],
    },
  ],
};
