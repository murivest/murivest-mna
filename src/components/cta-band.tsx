/** Closing CTA band: navy, one confidential action, one NDA route. */
import Link from "next/link";
import { CTA, CTA_NDA } from "../lib/site";

export default function CtaBand({
  title,
  body,
  primaryHref = CTA.href,
  primaryLabel = CTA.full,
  secondary = true,
  id = "confidential-diagnostic",
  kicker = "The next confidential step",
}: {
  title: string;
  body: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondary?: boolean;
  id?: string;
  kicker?: string;
}) {
  return (
    <section className="closing-band" id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="closing-grid">
          <div className="closing-copy">
            <p className="closing-kicker reveal">
              <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" />
              {kicker}
            </p>
            <h2 className="closing-title reveal" id={`${id}-title`}>
              {title}
            </h2>
            <p className="closing-body reveal">{body}</p>
            <div className="closing-action reveal">
              <Link className="btn btn--light" href={primaryHref}>
                {primaryLabel}
              </Link>
              {secondary ? (
                <Link className="band-ghost-link" href={CTA_NDA.href}>
                  {CTA_NDA.label} <span aria-hidden="true">→</span>
                </Link>
              ) : null}
            </div>
          </div>
          <aside className="closing-aside reveal" aria-label="What happens next">
            <p className="closing-aside-head">What happens next</p>
            <ol>
              <li><span>01</span>A principal reads your note and replies within one business day.</li>
              <li><span>02</span>A thirty-minute call on the situation in outline. No documents required.</li>
              <li><span>03</span>A mutual NDA is signed before any substantive detail moves.</li>
            </ol>
            <p className="closing-aside-note">No pitch deck. No obligation. No mailing list.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
