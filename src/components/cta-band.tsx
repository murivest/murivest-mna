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
}: {
  title: string;
  body: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondary?: boolean;
  id?: string;
}) {
  return (
    <section className="closing-band" id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="grid">
          <p className="sec-kicker sec-kicker--bronze reveal">
            <span aria-hidden="true">—</span> The next confidential step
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
                {CTA_NDA.label}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}