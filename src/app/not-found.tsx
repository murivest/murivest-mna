import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container">
        <p className="sec-kicker sec-kicker--bronze">
          <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> 404
        </p>
        <h1 className="page-title">This page is not on the record.</h1>
        <p className="page-intro">
          The address does not match anything the firm publishes. The work itself is described on the
          pages below — or search the research library from the insights page.
        </p>
        <ul className="research-foot-links reveal is-visible">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/what-we-do">What we do</Link></li>
          <li><Link href="/market-intelligence">Market Intelligence</Link></li>
          <li><Link href="/insights">Insights and research</Link></li>
          <li><Link href="/capital-thresholds">Capital Threshold Monitor</Link></li>
          <li><Link href="/contact">Request a diagnostic</Link></li>
        </ul>
      </div>
    </section>
  );
}
