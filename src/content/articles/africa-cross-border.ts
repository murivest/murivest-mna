import type { Article } from '../types';

export const africaCrossBorder: Article = {
  slug: 'cross-border-ma-africa-regulatory-playbook',
  title: 'Cross-Border M&A in Africa: The Order of Approvals',
  seoTitle: 'Cross-Border M&A in Africa: Regulatory Approvals and Sequencing Playbook',
  dek: 'In African transactions, the deal letter is often the least important document. The filing calendar decides when — and sometimes whether — a deal closes.',
  category: 'REGULATION',
  kind: 'Playbook',
  date: '2026-12-11',
  dateDisplay: '11 December 2026',
  minutes: 9,
  metaDesc:
    'Cross-border M&A in Africa: how to sequence merger control, sector licences, capital thresholds, exchange control and foreign investment approvals.',
  keyPoints: [
    'Regulatory approvals usually decide the signature-to-close timetable, not the parties.',
    'Sector approvals for banks, insurers, telecoms and health care often outrank merger control in importance.',
    'A multi-country transaction needs one clearance ledger with a single owner and a date for every filing.',
    'Capital thresholds can force consolidation or restructuring years before a transaction is announced.',
    'Gun-jumping and premature integration are expensive habits: build standstill rules into the transition plan.',
  ],
  topics: ['clearance', 'capital-thresholds', 'cross-border', 'africa'],
  faqs: [
    {
      q: 'Which regulatory approvals are needed for M&A in Africa?',
      a: 'It depends on the countries and sectors. Typical approvals include merger control, sector regulator consent for a change of ownership, foreign-investment screening, exchange-control clearance and tax registration. Licensed institutions usually need the sector regulator’s approval first.',
    },
    {
      q: 'How long do regulatory approvals take in African M&A?',
      a: 'Timelines vary widely by regime and complexity. A single-country, non-sensitive deal may clear in weeks or a few months. Multi-jurisdiction transactions or deals involving licensed businesses can take a year or more. The clearance plan should assume the slowest realistic case.',
    },
    {
      q: 'What is gun-jumping in M&A?',
      a: 'Taking control or coordinating commercial decisions before the required approvals are received. It can lead to fines, delays or unwinding. The remedy is a clear standstill protocol, especially for multi-jurisdiction filings.',
    },
  ],
  body: [
    {
      t: 'lead',
      text: 'A board can agree a price in a fortnight. It can spend the next eighteen months waiting for approvals. In cross-border African transactions, the filing sequence is not an administrative detail. It is the real deal timetable — and it should be mapped before anyone sees a term sheet.',
    },
    { t: 'h2', id: 'five-layers', text: 'The five layers of approval' },
    {
      t: 'p',
      text: 'Most transactions cross some subset of five approval layers. Not every deal triggers every layer, but the board should know which ones apply and which override the others.',
    },
    {
      t: 'ol',
      items: [
        'Sector regulator: banks, insurers, telecoms, power, health care and other licensed businesses need consent to change control. This often includes fit-and-proper tests on the buyer’s owners and a licence-transfer process.',
        'Competition authority: merger notification thresholds vary by country. Regional regimes can also apply, and some transactions need filings in several capitals.',
        'Securities and takeover rules: listed targets add offer documents, disclosure timetables and minority-shareholder protections.',
        'Foreign investment and exchange control: approval to invest, hold assets or repatriate funds can sit with a treasury, central bank or investment authority.',
        'Tax, land and employment consents: stamp duty, land transfers and employee consultations can delay completion even when competition clearance has arrived.',
      ],
    },
    { t: 'h2', id: 'sector-first', text: 'Start with the licence, not the merger filing' },
    {
      t: 'p',
      text: 'In regulated sectors, the sector regulator is often the long pole. A bank acquisition may need approval of new controlling shareholders, a revised licence and confirmation of capital adequacy. An insurer may need approval for the transfer of portfolios. A telecoms deal may involve spectrum and infrastructure conditions.',
    },
    {
      t: 'p',
      text: 'Bring sector counsel in early. Pre-filing engagement with the regulator can clarify what information will be required, who will examine it and what conditions are likely. It also helps to address the question regulators care about most: who will own and run the institution after closing?',
    },
    {
      t: 'callout',
      title: 'The licence test',
      text: 'Ask what the regulator needs to see before it will approve new owners: clean sources of funds, a credible business plan, a capital plan and management with a clean record. Prepare those before the filing, not in response to a query.',
    },
    { t: 'h2', id: 'capital', text: 'Capital thresholds can force the transaction' },
    {
      t: 'p',
      text: 'In several African markets, minimum capital requirements for banks, insurers and mortgage finance companies have been rising in steps. A threshold is a deadline with a number attached. When it rises, a board has four broad responses: raise new capital, combine with another institution, sell non-core assets, or shrink to fit a smaller licence class.',
    },
    {
      t: 'p',
      text: 'The earlier a board reads the threshold, the more options remain available. A combination negotiated early can choose terms and structure. A combination forced in the final quarter before a deadline usually accepts whatever terms the counterparty offers. That is why the Capital Threshold Monitor is a transaction tool, not merely a research note.',
    },
    { t: 'h2', id: 'ledger', text: 'One clearance ledger, one owner' },
    {
      t: 'p',
      text: 'For a transaction spanning several countries, create a single clearance ledger. It should list each jurisdiction, the filing, the statutory clock, the owner, the required information, the filing date, the current status and the risk. Review it weekly with counsel and the board’s transaction committee.',
    },
    {
      t: 'table',
      head: ['Workstream', 'Question to answer', 'Owner'],
      rows: [
        ['Sector consent', 'Can the licence transfer and who must pass fit-and-proper tests?', 'Sector counsel / CEO'],
        ['Merger control', 'Which thresholds are crossed and what are the clocks?', 'Competition counsel'],
        ['Foreign investment', 'Is approval required and what conditions may apply?', 'Local counsel'],
        ['Exchange control', 'Can funds be invested and repatriated, and on what evidence?', 'CFO / treasury'],
        ['Tax and land', 'What transfer taxes and registrations are payable and when?', 'Tax counsel'],
        ['People', 'Which employees need consultation, notice or new contracts?', 'COO / HR'],
      ],
      caption: 'A clearance ledger like this should be live from the first confidential approach, not from signing.',
    },
    { t: 'h2', id: 'standstill', text: 'Protect the gap between signing and closing' },
    {
      t: 'p',
      text: 'After signing, the buyer may be tempted to plan integration with the target’s management. That is sensible up to a point, but it can cross the line into gun-jumping or violate a standstill. Decide in advance what information can be shared, who can give instructions and what decisions must wait for clearance.',
    },
    {
      t: 'p',
      text: 'The long-stop date should reflect the slowest realistic approval. If the date is too short, the parties face a renegotiation under pressure or an unnecessary failure. If it is realistic, the team can manage the process calmly and keep the relationship with regulators constructive.',
    },
    { t: 'h2', id: 'completion', text: 'Close the conditions before completion day' },
    {
      t: 'p',
      text: 'A clean closing is prepared weeks in advance. Confirm funds flow, obtain documents, register transfers, notify employees and customers in the agreed order, and track every condition against evidence. The deal is complete when the business can operate under its new owners without a missing consent.',
    },
    {
      t: 'p',
      text: 'Cross-border African M&A rewards patience with a map. The board that knows the order of approvals keeps control of the timetable. The board that treats regulation as a surprise pays for it in price, delay or lost credibility.',
    },
  ],
};
