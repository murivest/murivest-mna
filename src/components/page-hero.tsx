/** Page hero: kicker + title + supporting copy + optional CTAs + framed photo.
 *  `variant="home"` uses the large hero classes; inner pages use page classes.
 *  The image uses next/image with priority, which sets fetch priority and
 *  reserves space (no layout shift). */
import Image from "next/image";
import Link from "next/link";
import { IMG_ALT, IMG_DIMS } from "../lib/site";

export interface HeroCta {
  label: string;
  href: string;
  ghost?: boolean;
}

export interface PageHeroProps {
  variant?: "home" | "page";
  kicker?: string;
  kickerClass?: string;
  title: string;
  sub?: string;
  intro?: string;
  img: string;
  alt?: string;
  ctas?: HeroCta[];
}

export default function PageHero({
  variant = "page",
  kicker,
  kickerClass = "label label--bronze hero-label",
  title,
  sub,
  intro,
  img,
  alt,
  ctas,
}: PageHeroProps) {
  const [w, h] = IMG_DIMS[img] ?? [1344, 768];
  const altText = alt ?? IMG_ALT[img] ?? "Murivest M&A Co. Ltd transaction materials";

  return (
    <section className={variant === "home" ? "hero" : "page-hero"}>
      <div className="container">
        <div className="grid hero-grid">
          <div className="hero-copy">
            {kicker ? <p className={`${kickerClass} reveal`}>{kicker}</p> : null}
            <h1 className={variant === "home" ? "hero-title reveal" : "page-title reveal"}>{title}</h1>
            {sub ? <p className="hero-subline reveal">{sub}</p> : null}
            {intro ? <p className="page-intro reveal">{intro}</p> : null}
            {ctas && ctas.length > 0 ? (
              <div className="hero-actions reveal">
                {ctas.map((cta) => (
                  <Link
                    key={cta.href + cta.label}
                    className={cta.ghost ? "btn btn--ghost" : "btn"}
                    href={cta.href}
                  >
                    {cta.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          <div className="hero-photo reveal">
            <div className="photo-frame">
              <Image
                src={img}
                alt={altText}
                width={w}
                height={h}
                priority
                sizes="(min-width: 960px) 50vw, 100vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}