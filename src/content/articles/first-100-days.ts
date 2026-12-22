import type { Article } from '../types';

export const first100Days: Article = {
  slug: 'first-100-days-post-merger-integration',
  title: 'The First 100 Days After Closing',
  seoTitle: 'Post-Merger Integration: The First 100 Days After Closing Playbook',
  dek: 'Value leaks after signing. The first hundred days decide whether the deal you priced becomes the company you own.',
  category: 'POST-MERGER INTEGRATION',
  kind: 'Playbook',
  date: '2026-12-04',
  dateDisplay: '4 December 2026',
  minutes: 8,
  metaDesc:
    'Post-merger integration playbook: the first 100 days after closing, covering day-one actions, leadership, customers, systems and synergy tracking.',
  keyPoints: [
    'Integration planning starts before signing, not on closing day.',
    'Day one should be calm and decisive: leaders named, communication made, customers reassured.',
    'Synergy targets need owners, baselines and a monthly cadence, or they become wishes.',
    'Protect the revenue engine first. Customers and key talent leave faster than systems fail.',
    'Culture is not a soft issue. It decides whether decisions speed up or slow down.',
  ],
  topics: ['integration', 'synergy', 'leadership', 'post-merger'],
  faqs: [
    {
      q: 'Why are the first 100 days after closing important?',
      a: 'They set the tone for employees, customers and investors. Decisions made — or avoided — in that period establish whether the combined company can act as one organisation and whether the synergies in the deal model remain credible.',
    },
    {
      q: 'When should integration planning start?',
      a: 'Before signing, using clean-team protocols where required by competition or confidentiality rules. The plan should be detailed for day one and the first 100 days, then broader for the first year.',
    },
    {
      q: 'What is the biggest integration risk?',
      a: 'Losing customers and key people while management is distracted by internal process. The combined company must protect the revenue engine even as it integrates systems and costs.',
    },
  ],
  body: [
    {
      t: 'lead',
      text: 'The signing celebration lasts an evening. The integration work lasts a year. In that first hundred days, employees decide whether they trust the new owner, customers decide whether to stay, and the market decides whether the synergy case was credible. A board that waits for closing day to think about this has already lost time.',
    },
    { t: 'h2', id: 'before-close', text: 'Before closing: build the landing plan' },
    {
      t: 'p',
      text: 'Integration planning should start during diligence. Use a small team under clean-team rules if competition law requires it. The output should answer four questions: Who leads the combined business? What happens to customers on day one? Which decisions must be made immediately? How will we track value?',
    },
    {
      t: 'p',
      text: 'Name the integration leader early. This should be a senior person with authority across functions, not a part-time coordinator. Give them a direct line to the CEO and the transaction committee. Set a decision cadence: weekly for the first month, fortnightly after that.',
    },
    { t: 'h2', id: 'day-one', text: 'Day one: calm and decisive' },
    {
      t: 'p',
      text: 'Employees, customers and suppliers will read everything on day one as a signal. Keep it simple. Announce the leadership structure. Explain what will not change immediately. Tell customers who their contact is. Avoid vague promises of “exciting synergies”.',
    },
    {
      t: 'ul',
      items: [
        'Leadership: who owns each function, with clear authority.',
        'Customers: no disruption to service, contracts or account management.',
        'Employees: what changes now, what stays, and when they will hear more.',
        'Systems: a priority list, not a big-bang migration.',
        'Reporting: a short daily dashboard for the first two weeks.',
      ],
    },
    {
      t: 'callout',
      title: 'The day-one rule',
      text: 'If an employee cannot answer three questions by the end of day one — who is my boss, what is expected of me, will I have a job — the integration plan is not ready.',
    },
    { t: 'h2', id: 'revenue', text: 'Protect the revenue engine first' },
    {
      t: 'p',
      text: 'Cost synergies are attractive because they are measurable. But revenue loss is the silent deal killer. In the first hundred days, put your best people on customer retention, sales coverage and product continuity. Call the top twenty customers. Track churn weekly. Make it clear that nobody blames the sales team for a customer loss caused by an integration delay.',
    },
    {
      t: 'p',
      text: 'At the same time, identify the people who cannot be lost. This includes salespeople, engineers, plant managers and anyone who holds customer relationships or critical knowledge. Have retention conversations early. Do not assume a bonus will fix an unsettled reporting line.',
    },
    { t: 'h2', id: 'synergy', text: 'Make the synergy case operational' },
    {
      t: 'p',
      text: 'A synergy number in a board paper becomes real only when it is broken down into projects, owners and dates. Create a synergy register: each line, the baseline, the target, the owner, the risks and the next milestone. Review actuals against baseline every month.',
    },
    {
      t: 'p',
      text: 'Separate cost synergies from revenue synergies. Cost synergies are more controllable and should be delivered first. Revenue synergies usually arrive later and depend on customers accepting a combined offer. Be candid with the board when a revenue synergy slips; forecasts that are never revised lose credibility.',
    },
    { t: 'h2', id: 'culture', text: 'Take culture seriously, without slogans' },
    {
      t: 'p',
      text: 'Culture shows up in how decisions are made, how conflict is handled and who is listened to. In an acquisition, employees from the smaller company may assume the buyer’s way is the only way. That can be costly. The best people leave when they feel they have lost status or voice.',
    },
    {
      t: 'p',
      text: 'Without using the word “culture”, design a few practical rules: how meetings are run, how decisions are escalated, which behaviours are rewarded and how dissenting views are heard. Then watch who gets promoted in the first year. That tells you what the combined company really values.',
    },
    { t: 'h2', id: 'governance', text: 'A hundred-day dashboard for the board' },
    {
      t: 'table',
      head: ['Measure', 'Why it matters', 'Cadence'],
      rows: [
        ['Customer retention / churn', 'Shows whether the revenue base is holding', 'Weekly'],
        ['Key talent retained', 'Protects capability and customer relationships', 'Monthly'],
        ['Synergy run-rate vs plan', 'Tests whether the deal model is being delivered', 'Monthly'],
        ['Day-one decisions closed', 'Measures integration pace', 'Weekly for 30 days'],
        ['Employee pulse', 'Early warning on morale and uncertainty', 'Day 30 and day 90'],
        ['Customer complaints / service levels', 'Detects operational disruption', 'Weekly'],
      ],
      caption: 'A simple hundred-day dashboard beats a comprehensive report that no one reads.',
    },
    {
      t: 'p',
      text: 'One hundred days is not enough to finish an integration. It is enough to show whether the combined company is on course. The board that measures early, protects revenue and makes decisions cleanly gives the deal its best chance to create the value it promised.',
    },
  ],
};
