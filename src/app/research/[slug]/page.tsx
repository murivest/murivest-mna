/** Research article page: /research/<slug>. Editorial layout with key points,
 *  contents, FAQ, related reading and structured data. */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, articleKind, getArticle, relatedArticles, KIND_LABEL } from "../../../content";
import {
  articleImage,
  articleSections,
  MetaLine,
  ArticleBody,
  ResearchFoot,
  ResearchCard,
} from "../../../components/research-view";
import CtaBand from "../../../components/cta-band";
import { JsonLd } from "../../../components/jsonld";
import { SITE, CTA } from "../../../lib/site";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const title = article.seoTitle ?? article.title;
  return {
    title: `${title} | Murivest M&A Co. Ltd`,
    description: article.metaDesc,
    alternates: { canonical: "/research/" + article.slug },
    openGraph: {
      title,
      description: article.metaDesc,
      url: SITE + "/research/" + article.slug,
      type: "article",
      publishedTime: article.date,
      authors: ["Murivest M&A Co. Ltd"],
      section: article.category,
      tags: article.topics,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: article.metaDesc,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const img = articleImage(article);
  const kind = articleKind(article);
  const sections = articleSections(article);
  const related = relatedArticles(article, 3);
  const url = SITE + "/research/" + article.slug;

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: article.title,
        description: article.metaDesc,
        datePublished: article.date,
        dateModified: article.date,
        articleSection: article.category,
        author: { "@type": "Organization", name: "Murivest M&A Co. Ltd", url: SITE + "/" },
        publisher: { "@type": "Organization", name: "Murivest M&A Co. Ltd", url: SITE + "/" },
        mainEntityOfPage: url,
        image: SITE + img.src,
        keywords: article.topics.join(", "),
        wordCount: article.minutes * 210,
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Insights and research", item: SITE + "/insights" },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
      ...(article.faqs && article.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: article.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <article className="research-article">
      <header className="article-header">
        <div className="container">
          <nav className="breadcrumbs breadcrumbs--article" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/insights">Insights and research</Link></li>
              <li><span aria-current="page">{article.category.charAt(0) + article.category.slice(1).toLowerCase()}</span></li>
            </ol>
          </nav>
          <div className="article-header-grid">
            <div className="article-header-copy">
              <MetaLine article={article} />
              <h1 className="article-title reveal">{article.title}</h1>
              <p className="article-dek reveal">{article.dek}</p>
              <p className="article-byline reveal">
                <span>By Murivest M&amp;A Co. Ltd</span>
                <span className="meta-sep" aria-hidden="true">·</span>
                <span>{KIND_LABEL[kind]}</span>
              </p>
            </div>
            <figure className="article-figure reveal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.alt} width={img.w} height={img.h} loading="eager" fetchPriority="high" />
            </figure>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="article-layout">
          <aside className="article-aside">
            <div className="card bullet-card article-keys reveal">
              <p className="aside-label">Key points</p>
              <ul className="tlist">
                {article.keyPoints.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
            </div>
            {sections.length > 0 ? (
              <nav className="article-toc reveal" aria-label="On this page">
                <p className="aside-label">On this page</p>
                <ol>
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`}>{s.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}
            <div className="article-aside-cta reveal">
              <p className="aside-label">Take it to a partner</p>
              <p>A confidential diagnostic applies the thinking to your board’s situation.</p>
              <Link className="text-link" href={CTA.href}>
                Request a diagnostic <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>

          <div className="article-main">
            <div className="article-body">
              <ArticleBody article={article} />
            </div>

            {article.faqs && article.faqs.length > 0 ? (
              <section className="article-faq" id="faq" aria-labelledby="article-faq-title">
                <p className="aside-label">Frequently asked</p>
                <h2 id="article-faq-title">Questions boards ask next.</h2>
                {article.faqs.map((f) => (
                  <div className="faq-item" key={f.q}>
                    <h3>{f.q}</h3>
                    <p>{f.a}</p>
                  </div>
                ))}
              </section>
            ) : null}

            <footer className="article-source-note">
              <p>
                <strong>How to use this paper.</strong> It is research and market commentary, not legal,
                tax, investment or regulatory advice. Facts and figures are drawn from the sources
                named. Confirm current requirements with counsel, the relevant regulator or a Murivest
                partner before acting. See the <Link href="/legal">legal page</Link> for scope.
              </p>
            </footer>
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="section section--tint related-research" aria-labelledby="related-research-title">
          <div className="container">
            <div className="grid">
              <div className="col-main">
                <p className="sec-kicker sec-kicker--bronze reveal">
                  <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Continue reading
                </p>
                <h2 className="reveal" id="related-research-title">
                  Related briefings and playbooks.
                </h2>
              </div>
              <div className="col-body reveal">
                <p>
                  More on the same question, or the next decision a board faces after this one.
                </p>
                <p>
                  <Link className="text-link" href="/insights">
                    Browse the full library <span aria-hidden="true">→</span>
                  </Link>
                </p>
              </div>
            </div>
            <div className="research-grid">
              {related.map((a) => (
                <ResearchCard key={a.slug} article={a} path={"/research/" + a.slug} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        title="Bring the question to a partner."
        body="A confidential board diagnostic applies the research to your situation: where the clocks stand, which options remain open, and what the next quarter should decide."
      />
      <ResearchFoot />
      <JsonLd data={schema} />
    </article>
  );
}
