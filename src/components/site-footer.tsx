/** Site footer. One name, one positioning line, the mandate formats, the
 *  core pages, and the policy pages. A single scope line replaces the
 *  repeated exclusions statement. */
import Link from "next/link";
import { LEGAL_NAME, POSITIONING, SUPPORTING } from "../lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <p className="footer-firm">{LEGAL_NAME}</p>
            <p className="footer-trading">{POSITIONING}</p>
            <p className="footer-desc">
              An independent M&amp;A boutique running control transactions on the sell-side and the
              buy-side for Africa&rsquo;s large corporates and the groups that invest alongside them, from
              diagnosis to completion. {SUPPORTING} One senior team holds the process; the board holds the
              outcome.
            </p>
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
              <li><Link href="/#large-corporates">M&amp;A for large corporates in Africa</Link></li>
            </ul>
          </nav>
          <nav className="footer-col" aria-label="Pages">
            <p className="footer-head">The firm</p>
            <ul>
              <li><Link href="/capital-thresholds">Capital Threshold Monitor</Link></li>
              <li><Link href="/process">How we run a mandate</Link></li>
              <li><Link href="/sectors">Sectors</Link></li>
              <li><Link href="/insights">Insights and research</Link></li>
              <li><Link href="/why-murivest">Why Murivest</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
          <nav className="footer-col" aria-label="Confidential and legal">
            <p className="footer-head">Confidential and legal</p>
            <ul>
              <li><Link href="/contact">Request a confidential board diagnostic</Link></li>
              <li><Link href="/confidentiality">Confidentiality, conflicts and scope</Link></li>
              <li><Link href="/legal">Legal, privacy and terms</Link></li>
              <li><Link href="/legal#privacy">Privacy and data handling</Link></li>
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <p className="footer-exclusions">
            {LEGAL_NAME} provides M&amp;A and transaction services. Legal, audit, tax and financing work is
            coordinated with specialist providers.
          </p>
          <p className="footer-copyright">&copy; 2026 {LEGAL_NAME}</p>
        </div>
      </div>
    </footer>
  );
}