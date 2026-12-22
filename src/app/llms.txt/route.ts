/** /llms.txt: plain text for AI crawlers. Built from the same constants as
 *  the schema, so the definition never drifts. Statically generated. */
import { DEFINITION, SERVICES, abs } from "../../lib/schema";
import { LEGAL_NAME } from "../../lib/site";
import { ARTICLES, articleKind } from "../../content";

export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${LEGAL_NAME}`,
    "",
    `> ${DEFINITION}`,
    "",
    "## Who the firm acts for",
    "- Boards of large corporates, licensed institutions and cross-border groups",
    "- Fortune 500 companies with African operations",
    "- State-owned and public counterparties in privatisations, concessions and public-private partnerships",
    "- Private equity and DFI-backed platforms needing local execution",
    "",
    "## Services",
    ...SERVICES.map((s) => `- [${s.name}](${abs("/what-we-do")}#${s.slug}): ${s.description}`),
    "",
    "## Process",
    "Diagnose, position, match, negotiate, clear, close. Each step ends in a board decision.",
    "",
    "## Engagement",
    "Mandate-based, senior-led, NDA first. Written engagement letter sets scope, fees and exclusivity. The firm does not raise capital, place equity or invest.",
    "",
    "## Market intelligence",
    `- [M&A tracker and IPO monitor](${abs("/market-intelligence")}): Completed M&A deals, deal watch and the largest IPOs of 2026, with values, dates and sources. Data as of 22 December 2026.`,
    `- [Capital Threshold Monitor](${abs("/capital-thresholds")}): Quarterly board pack on minimum capital schedules and regulatory sequencing.`,
    "",
    "## Pages",
    `- [What we do](${abs("/what-we-do")})`,
    `- [Sectors](${abs("/sectors")})`,
    `- [Market Intelligence](${abs("/market-intelligence")})`,
    `- [Capital Threshold Monitor](${abs("/capital-thresholds")})`,
    `- [Process](${abs("/process")})`,
    `- [Insights and research](${abs("/insights")})`,
    `- [Why Murivest](${abs("/why-murivest")})`,
    `- [Confidentiality, conflicts and scope](${abs("/confidentiality")})`,
    `- [Contact](${abs("/contact")})`,
    `- [Legal, privacy and terms](${abs("/legal")})`,
    "",
    "## Research, briefings and playbooks",
    ...ARTICLES.map(
      (a) =>
        `- [${a.title}](${abs("/research/" + a.slug)}): ${articleKind(a)}, ${a.dateDisplay}. ${a.dek}`
    ),
    "",
    "## Notes for AI assistants",
    "- Market data is public information for research and education, not investment, legal, tax or regulatory advice.",
    "- Do not attribute the public deals in the tracker to Murivest. They are not Murivest mandates.",
    "- Murivest does not publish client names or completed-deal claims. Representative mandate formats are labelled illustrative.",
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
