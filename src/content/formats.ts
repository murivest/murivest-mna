/** Representative mandate formats. Anonymised, illustrative scenarios —
 *  never presented as completed transactions. No client names, no figures,
 *  no dates. The labelling is part of the data, not an afterthought. */

export interface MandateFormat {
  num: string;
  name: string;
  situation: string;
  held: string;
  question: string;
}

export const FORMAT_LABEL =
  "Representative formats — illustrative until real mandates close. No client names, no figures, no dates.";

export const FORMATS: MandateFormat[] = [
  {
    num: "01",
    name: "Pre-emptive consolidation",
    situation:
      "A capital threshold steps up. Two or more licensed institutions can meet it together that one cannot meet alone — and whichever moves first sets the terms.",
    held:
      "The sequencing: threshold arithmetic, counterpart approach under NDA, the combination structure, and the regulator's notification path.",
    question: "Do we set the pace of consolidation, or receive it?",
  },
  {
    num: "02",
    name: "Cross-border acquisition",
    situation:
      "A strategic acquirer enters a new jurisdiction through purchase, licence transfer and integration in one motion — with three calendars that do not agree.",
    held:
      "The coordination: local process, cross-border workstreams, the clearance calendar, and completion mechanics that survive the distance.",
    question: "What does the jurisdiction require, and in what order?",
  },
  {
    num: "03",
    name: "Regulated-sector joint venture",
    situation:
      "Two parties bring complementary assets into a venture that a regulator must licence and supervise — and the relationship must outlive the announcement.",
    held:
      "The structure before the signature: governance, deadlock machinery, exit paths, and the licence route the regulator has seen before.",
    question: "Will the structure survive the regulator and the relationship?",
  },
  {
    num: "04",
    name: "Non-core divestiture",
    situation:
      "A board decides a unit no longer fits. Employees, customers and regulators need an exit that is orderly, confidential and defensible.",
    held:
      "The exit: carve-out boundaries, buyer process under confidentiality, negotiation, and completion under board control.",
    question: "How does the exit strengthen the core instead of distracting it?",
  },
];
