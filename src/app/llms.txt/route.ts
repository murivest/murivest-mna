/** /llms.txt: plain text for AI crawlers. Built from the same constants as
 *  the schema, so the definition never drifts. Statically generated. */
import { DEFINITION, SERVICES, abs } from "../../lib/schema";
import { LEGAL_NAME } from "../../lib/site";

export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${LEGAL_NAME}`,
    "",
    `> ${DEFINITION}`,
    "",
    "## Who the firm acts for",
    "- Boards of African-headquartered groups and large corporates",
    "- Fortune 500 companies with African operations",
    "- State-owned and public counterparties in privatisations, concessions and public-private partnerships",
    "- Private equity and DFI-backed platforms needing local execution",
    "",
    "## Services",
    ...SERVICES.map((s) => `- [${s.name}](${abs("/what-we-do")}#${s.slug}): ${s.description}`),
    "",
    "## Process",
    "Diagnose, position, match, negotiate, clear, close.",
    "",
    "## Engagement",
    "Mandate-based, senior-led, NDA first. Written engagement letter sets scope, fees and exclusivity.",
    "",
    "## Pages",
    `- [What we do](${abs("/what-we-do")})`,
    `- [Process](${abs("/process")})`,
    `- [Sectors](${abs("/sectors")})`,
    `- [Capital Threshold Monitor](${abs("/capital-thresholds")})`,
    `- [Insights and research](${abs("/insights")})`,
    `- [Why Murivest](${abs("/why-murivest")})`,
    `- [Contact](${abs("/contact")})`,
    `- [Legal, privacy and terms](${abs("/legal")})`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}