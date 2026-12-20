/** Contact-form data. Nine transaction categories, six sectors, optional size
 *  and timetable — the brief's field set, exactly. */

export const TRANSACTION_TYPES = [
  "Sell-side M&A",
  "Buy-side M&A",
  "Management buy-out (MBO)",
  "Buy-out / investor acquisition (LBO)",
  "Divestiture or spin-off",
  "Joint venture",
  "Public-private partnership",
  "Pre-emptive combination / capital-threshold response",
  "Transaction support or second opinion",
];

export const INDUSTRIES = [
  "Financial services",
  "Insurance",
  "Healthcare",
  "Logistics & distribution",
  "Agribusiness",
  "Technology & ICT",
  "Other",
];

export const VALUE_RANGES = [
  "Under USD 10 million",
  "USD 10–50 million",
  "USD 50–250 million",
  "Above USD 250 million",
  "Prefer not to say",
];

export const TIMETABLES = ["Immediate", "Within 6 months", "6–12 months", "12–24 months", "Exploratory"];

export const CONTACT_METHODS = ["Email", "Telephone", "Video call", "In person"];

export const PRIVACY_NOTICE =
  "Submissions reach the firm's principals directly and are treated as confidential. Details are used only to respond to the enquiry and are retained no longer than the conversation requires. Do not send transaction documents, financial records or counterparty names through this form; those are exchanged under a mutual confidentiality agreement on secure channels after the first conversation.";

export const CONSENT_LABEL =
  "I have read the privacy statement and understand that these details are used only to respond to this enquiry.";

export const NEXT_STEPS = [
  "A principal replies within one business day.",
  "A thirty-minute call, confidential, no documents required.",
  "If there is a mandate to discuss, a mutual confidentiality agreement is signed before substantive detail moves in either direction.",
];

export const CONFIRMATION = {
  title: "Enquiry received.",
  body: "Thank you. A principal reads every enquiry personally and will reply within one business day, with a proposed time for a first confidential call and any questions that will make the conversation useful. Nothing is shared outside the firm, and no documents are required before the call.",
};
