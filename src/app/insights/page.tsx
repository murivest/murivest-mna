/** Insights and research (/insights): featured briefing, editorial shelves,
 *  the searchable library and the question bank. */
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/page-hero";
import { ARTICLES, articleKind, KIND_LABEL } from "../../content";
import { TOPIC_GROUPS } from "../../content/topics";
import { TopicIndex, ResearchFoot, ResearchCard, articleImage } from "../../components/research-view";
import ResearchIndex from "../../components/research-index";
import CtaBand from "../../components/cta-band";
import { JsonLd } from "../../components/jsonld";
import { buildMetadata } from "../../lib/seo";
import { SITE, CTA } from "../../lib/site";

export const metadata: Metadata = buildMetadata({
  path: "/insights",
  title: "Insights and Research — M&A Briefings and Board Playbooks | Murivest M&A Co. Ltd",
  description:
    "M&A market briefings, board playbooks and research papers on deal strategy, valuation, IPOs, cross-border regulation, AI diligence and post-merger integration.",
});

const SHELVES: Array<{ kind: NonNullable<(typeof ARTICLES)[number]["kind"]>; name: string; text: string }> = [
  {
    kind: "Briefing",
    name: "Market briefings",
    text: "What changed in the market, why it matters to a board and what to do about it. Short enough for a board pack, sourced enough to rely on.",
  },
  {
    kind: "Playbook",
    name: "Board playbooks",
    text: "Step-by-step guides for a sale, an acquisition, a cross-border approval sequence or the first hundred days after closing.",
  },
  {
    kind: "Research",
    name: "Research papers",
    text: "Longer papers on valuation, structures, clearance and deal process, grounded in the published literature and transaction practice.",
  },
];

const HUB_SCHEMA: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Murivest M&A Co. Ltd Insights and Research",
  description:
    "Market briefings, board playbooks and research papers on M&A strategy, valuation, IPOs, regulation and deal execution.",
  url: SITE + "/insights",
  hasPart: ARTICLES.map((a) => ({
    "@type": "BlogPosting",
    headline: a.title,
    url: SITE + "/research/" + a.slug,
    datePublished: a.date,
  })),
};

export default function InsightsPage() {
  const featured = ARTICLES.find((a) => a.featured) ?? ARTICLES[0];
  const featuredImg = articleImage(featured);
  const rest = ARTICLES.filter((a) => a.slug !== featured.slug);
  const counts = {
    Briefing: ARTICLES.filter((a) => articleKind(a) === "Briefing").length,
    Playbook: ARTICLES.filter((a) => articleKind(a) === "Playbook").length,
    Research: ARTICLES.filter((a) => articleKind(a) === "Research").length,
  };

  return (
    <>
      <JsonLd data={HUB_SCHEMA} />

      <PageHero
        kicker="Insights and research"
        title="What boards ask, answered plainly."
        intro="Three shelves, one standard: would this help a board decide? Market briefings explain what changed. Playbooks show how to run the work. Research papers go deeper into the method. None describes a client mandate."
        img="/images/hero-research.webp"
        alt="Bound research papers beside a fountain pen on a dark library table"
        meta={[`${ARTICLES.length} published papers`, "Briefings · Playbooks · Research", "With sources"]}
        ctas={[{ label: "Request a confidential board diagnostic", href: CTA.href }]}
      />

      {/* Featured briefing */}
      <section className="section" aria-labelledby="featured-title">
        <div className="container">
          <div className="feature-grid">
            <Link href={"/research/" + featured.slug} className="feature-image reveal" tabIndex={-1} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={featuredImg.src} alt="" width={featuredImg.w} height={featuredImg.h} />
            </Link>
            <div className="feature-copy reveal">
              <p className="feature-kicker">
                <span className="chip">Featured</span>
                <span>{KIND_LABEL[articleKind(featured)]}</span>
                <span className="meta-sep" aria-hidden="true">·</span>
                <time dateTime={featured.date}>{featured.dateDisplay}</time>
              </p>
              <h2 id="featured-title">
                <Link href={"/research/" + featured.slug}>{featured.title}</Link>
              </h2>
              <p className="feature-dek">{featured.dek}</p>
              <ul className="feature-points">
                {featured.keyPoints.slice(0, 3).map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
              <p className="feature-actions">
                <Link className="btn" href={"/research/" + featured.slug}>
                  Read the briefing
                </Link>
                <Link className="text-link" href="/market-intelligence">
                  Open the deal tracker <span aria-hidden="true">→</span>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial shelves */}
      <section className="section section--tint" aria-labelledby="shelves-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> The shelves
              </p>
              <h2 className="reveal" id="shelves-title">
                Decided by the question, not the word count.
              </h2>
            </div>
            <div className="col-body reveal">
              <p>
                Some questions need a page. Others need a plan. Each paper is labelled with its format
                so you can choose the depth your board needs.
              </p>
            </div>
          </div>
          <div className="shelf-grid">
            {SHELVES.map((s, i) => (
              <article className="shelf-card reveal" key={s.kind}>
                <p className="shelf-num">{String(i + 1).padStart(2, "0")}</p>
                <h3>{s.name}</h3>
                <p className="shelf-text">{s.text}</p>
                <p className="shelf-count">{counts[s.kind]} published</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Latest research */}
      <section className="section" aria-labelledby="latest-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Latest
              </p>
              <h2 className="reveal" id="latest-title">
                New on the desk.
              </h2>
            </div>
            <div className="col-body reveal">
              <p>
                The most recent briefings and playbooks, starting with the 2026 market record and what
                it means for 2027.
              </p>
            </div>
          </div>
          <div className="research-grid">
            {rest.slice(0, 6).map((a) => (
              <ResearchCard key={a.slug} article={a} path={"/research/" + a.slug} />
            ))}
          </div>
        </div>
      </section>

      {/* Searchable library */}
      <section className="section section--tint" id="library">
        <div className="container">
          <div className="grid band-head">
            <p className="sec-kicker reveal">
              <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> The library
            </p>
            <h2 className="col-main reveal">Search every paper.</h2>
            <p className="col-body reveal">
              Filter by format or topic. Each paper states the question, the evidence and what the
              transaction process should do about it. Sources are named.
            </p>
          </div>
          <ResearchIndex articles={ARTICLES} />
        </div>
      </section>

      {/* Question bank */}
      <section className="section">
        <div className="container">
          <div className="grid band-head">
            <p className="sec-kicker sec-kicker--bronze reveal">
              <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> The question bank
            </p>
            <h2 className="col-main reveal">Questions we are asked.</h2>
            <p className="col-body reveal">
              The questions that open most first conversations, grouped by subject, each linked to the
              paper that carries the working answer.
            </p>
          </div>
          <TopicIndex groups={TOPIC_GROUPS} />
        </div>
      </section>

      <CtaBand
        title="Take the question to a partner."
        body="If a paper stops short of the decision your board is facing, a confidential diagnostic finishes it: where the clocks stand, which options remain open, what to decide next quarter."
      />
      <ResearchFoot />
    </>
  );
}
