import type { Article } from '../types';

export const aiMnaDiligence: Article = {
  slug: 'ai-mna-diligence-buying-technology',
  title: 'Buying AI Without Buying a Liability',
  seoTitle: 'AI M&A Due Diligence: How to Buy AI Technology Without Hidden Liability',
  dek: 'AI targets look cheap until you test the data rights, the model dependencies and the customer contracts. Here is the diligence a board should demand.',
  category: 'TECHNOLOGY & AI',
  kind: 'Briefing',
  date: '2026-12-14',
  dateDisplay: '14 December 2026',
  minutes: 8,
  metaDesc:
    'AI M&A due diligence checklist for boards: IP ownership, training data rights, model and cloud dependencies, regulation and talent retention.',
  keyPoints: [
    'A demo proves the model works today. Diligence must prove the company owns the inputs, the outputs and the right to sell them.',
    'Training-data rights, open-source licences and customer contracts are the three most common sources of hidden AI liability.',
    'Model and cloud dependencies can turn a high-margin software business into a reseller with a thin multiple.',
    'AI regulation is arriving sector by sector. Map obligations before signing, not after closing.',
    'The value is often in the people. Retention terms belong in the deal, not in a hope that they stay.',
  ],
  topics: ['technology', 'ai', 'diligence', 'ip'],
  faqs: [
    {
      q: 'What should boards check before buying an AI company?',
      a: 'Five things: who owns the training data and model weights, whether the company can sublicense its technology, how dependent it is on third-party model and cloud providers, what regulation applies to its use cases, and whether the key technical team is locked in.',
    },
    {
      q: 'Can an acquirer rely on open-source AI models?',
      a: 'Only after checking the licence. Some open-source models allow commercial use with conditions on attribution or sharing; others restrict use in competing products. A licence review should be part of legal diligence.',
    },
    {
      q: 'Why do AI acquisitions fail after closing?',
      a: 'Often because the buyer assumed the target owned assets it merely licensed, or that customers would accept a change of control. Integration failures also come from losing the research team or underestimating cloud costs.',
    },
  ],
  body: [
    {
      t: 'lead',
      text: 'AI companies are easy to fall in love with in a demonstration. The model is fast, the interface is polished and the growth chart is steep. Then you open the contracts and find that the company licenses the model, rents the data, relies on one cloud provider and has three engineers who could leave on Friday. That is not a technology acquisition. It is a bet on somebody else’s assets.',
    },
    { t: 'h2', id: 'what-you-are-buying', text: 'First, decide what you are actually buying' },
    {
      t: 'p',
      text: 'There are three common AI acquisition stories. The first is buying a product with customers. You want the customer base, the workflow and the data. The second is buying capability: a team, a model or a pipeline that accelerates your own roadmap. The third is buying capacity, such as compute or infrastructure. Each carries a different value driver and a different diligence plan.',
    },
    {
      t: 'p',
      text: 'Write down which one your board approves and which metrics will measure success. If the thesis is the team, lock in retention and expect the financial statements to matter less. If the thesis is the customer base, test churn and the contracts that protect it. If the thesis is the model, check ownership and cost of operation.',
    },
    { t: 'h2', id: 'data', text: 'Data rights: the first hidden liability' },
    {
      t: 'p',
      text: 'AI models learn from data. Ask three questions about every data set used for training or running the product: Where did it come from? What right did the company have to use it? Does the right to use it transfer to a buyer?',
    },
    {
      t: 'ul',
      items: [
        'Customer data: are customers allowed to have their data used for model training? Is that consent documented?',
        'Scraped data: does it respect terms of service, copyright and privacy law in the markets where you will sell?',
        'Human review data: did contractors consent to its use and is the label process documented?',
        'Open-source data sets: are there restrictions on commercial use or attribution?',
      ],
    },
    { t: 'h2', id: 'licences', text: 'Model and licence dependencies' },
    {
      t: 'p',
      text: 'A company may depend on a third-party model, a cloud platform or an open-source library. Each dependency has a contract. Read it for change-of-control clauses, pricing, minimum commitments, exclusivity and the right to compete. Then model the worst case: the provider doubles prices or launches a competing product.',
    },
    {
      t: 'p',
      text: 'Open-source licences vary widely. A permissive licence allows most uses. A copyleft licence can require sharing of derivative code. Some model licences add use restrictions. Legal counsel should review not only the code repositories but every model, data set and library in the production stack.',
    },
    {
      t: 'callout',
      title: 'The margin test',
      text: 'Ask what gross margin looks like if the third-party model provider raises prices by 50%. If the business cannot answer calmly, you have found a dependency that belongs in the price.',
    },
    { t: 'h2', id: 'regulation', text: 'Regulation and customer contracts' },
    {
      t: 'p',
      text: 'AI rules are being written sector by sector. Banking, insurance, health care and employment applications have existing duties on fairness, privacy, explainability and vendor risk. New AI-specific rules add obligations on model documentation, human oversight and incident reporting.',
    },
    {
      t: 'p',
      text: 'Check every customer contract for representations about AI use, data protection, service levels and audit rights. Some customers can terminate on a change of control. Some require approval before subcontractors handle data. These clauses affect the value of the revenue, not just the legal file.',
    },
    { t: 'h2', id: 'people', text: 'People, culture and compute' },
    {
      t: 'p',
      text: 'The most valuable asset in an early-stage AI company is often the research team. Diligence should identify who built the core system, what their contracts require and what they are likely to do after closing. Retention terms should be agreed before signing, not negotiated in the first ninety days.',
    },
    {
      t: 'p',
      text: 'Model the compute bill as well. Training and inference costs can move quickly, and a product priced before a price increase can be less profitable than it appears. Ask management for unit economics per customer, per request and per model version.',
    },
    { t: 'h2', id: 'contract-terms', text: 'Terms that protect the buyer' },
    {
      t: 'ol',
      items: [
        'Specific representations about data rights, open-source compliance and model ownership.',
        'Escrow or access arrangements for critical models, weights and source code.',
        'Retention and non-compete terms for the people who hold the key know-how.',
        'A clear cap and time limit on indemnities, with special treatment for IP claims.',
        'Completion conditions tied to customer consents and regulatory approvals where required.',
      ],
    },
    {
      t: 'p',
      text: 'AI assets are real assets. But they are intangible, portable and often licensed. Diligence should prove ownership and transferability before the board approves the price. A demo is evidence of possibility. It is not an asset.',
    },
  ],
};
