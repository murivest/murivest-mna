/** Site footer: one name, one positioning line, the mandate formats, the
 *  intelligence shelf, the core pages and the policy pages. */
import Link from "next/link";
import { LEGAL_NAME, POSITIONING, SUPPORTING } from "../lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-lead">
          <p className="footer-kicker">Murivest M&amp;A Co. Ltd</p>
          <p className="footer-statement">{POSITIONING}</p>
          <p className="footer-lead-note">{SUPPORTING} One senior team holds the process; the board holds the outcome.</p>
        </div>
        <div className="footer-grid">
          <div className="footer-col footer-col--brand">
            <p className="footer-firm">{LEGAL_NAME}</p>
            <p className="footer-trading">Independent M&amp;A counsel for boards</p>
            <p className="footer-desc">
              An independent M&amp;A boutique running control transactions on the sell-side and the
              buy-side for large corporates, licensed institutions and cross-border groups, from
              diagnosis to completion.
            </p>
            <p className="footer-footnote">NDA-first · Senior-led · Conflict-free</p>
          </div>
          <nav className="footer-col" aria-label="Mandate formats">
            <p className="footer-head">What we do</p>
            <ul>
              <li><Link href="/what-we-do#sell-side-and-buy-side-ma">Sell-side and buy-side M&amp;A</Link></li>
              <li><Link href="/what-we-do#buy-outs">Buy-outs (MBO / LBO)</Link></li>
              <li><Link href="/what-we-do#divestitures-and-spin-offs">Divestitures and spin-offs</Link></li>
              <li><Link href="/what-we-do#joint-ventures">Joint ventures</Link></li>
              <li><Link href="/what-we-do#public-private-partnerships">Public-private partnerships</Link></li>
              <li><Link href="/what-we-do#transaction-support">Transaction support</Link></li>
            </ul>
          </nav>
          <nav className="footer-col" aria-label="Intelligence and research">
            <p className="footer-head">Intelligence</p>
            <ul>
              <li><Link href="/market-intelligence">M&amp;A and IPO tracker</Link></li>
              <li><Link href="/market-intelligence#ipo-monitor">Global IPO monitor</Link></li>
              <li><Link href="/capital-thresholds">Capital Threshold Monitor</Link></li>
              <li><Link href="/insights">Insights and research</Link></li>
              <li><Link href="/research/ma-outlook-2027-boards">M&amp;A outlook 2027</Link></li>
              <li><Link href="/research/how-to-sell-a-company-board-playbook">How to sell a company</Link></li>
            </ul>
          </nav>
          <nav className="footer-col" aria-label="The firm">
            <p className="footer-head">The firm</p>
            <ul>
              <li><Link href="/sectors">Sectors</Link></li>
              <li><Link href="/process">How we run a mandate</Link></li>
              <li><Link href="/why-murivest">Why Murivest</Link></li>
              <li><Link href="/contact">Request a board diagnostic</Link></li>
              <li><Link href="/confidentiality">Confidentiality and conflicts</Link></li>
              <li><Link href="/legal">Legal, privacy and terms</Link></li>
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <p className="footer-exclusions">
            {LEGAL_NAME} provides M&amp;A and transaction services. Legal, audit, tax and financing work
            is coordinated with specialist providers. Market data is published for information only and
            is not investment advice.
          </p>
          <p className="footer-copyright">&copy; 2026 {LEGAL_NAME}</p>
        </div>
      </div>
    </footer>
  );
}
