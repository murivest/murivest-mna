import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <p className="label label--bronze">404</p>
        <h1 className="page-title">This page is not on the record.</h1>
        <p className="page-intro">
          The address does not match anything the firm publishes. The work itself is described on the
          pages below.
        </p>
        <ul className="research-foot-links reveal is-visible">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/what-we-do">What we do</Link></li>
          <li><Link href="/capital-thresholds">Capital Threshold Monitor</Link></li>
          <li><Link href="/process">Process</Link></li>
          <li><Link href="/why-murivest">Why Murivest</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </div>
    </section>
  );
}
