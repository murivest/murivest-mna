/** Research article page: /research/<slug>. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTICLES } from "../../../content";
import { ARTICLE_IMG, MetaLine, ArticleBody, ResearchFoot } from "../../../components/research-view";
import { JsonLd } from "../../../components/jsonld";
import { SITE } from "../../../lib/site";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.metaDesc,
    alternates: { canonical: "/research/" + article.slug },
    openGraph: {
      title: article.title,
      description: article.metaDesc,
      url: SITE + "/research/" + article.slug,
      type: "article",
      publishedTime: article.date,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const img = ARTICLE_IMG[article.slug];
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.metaDesc,
    datePublished: article.date,
    dateModified: article.date,
    author: { "@type": "Organization", name: "Murivest M&A Co. Ltd", alternateName: "Murivest & Co.", url: SITE + "/" },
    publisher: { "@type": "Organization", name: "Murivest M&A Co. Ltd", alternateName: "Murivest & Co.", url: SITE + "/" },
    mainEntityOfPage: SITE + "/research/" + article.slug,
    keywords: article.topics.join(", "),
    wordCount: article.minutes * 190,
  };

  return (
    <article className="research-article">
      <header className="article-header">
        <div className="container">
          <MetaLine article={article} />
          <h1 className="article-title reveal">{article.title}</h1>
          <p className="article-dek reveal">{article.dek}</p>
          <div className="card bullet-card article-keys reveal">
            <h2>Key points</h2>
            <ul className="tlist">
              {article.keyPoints.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </div>
        </div>
      </header>
      <div className="container">
        {img ? (
          <figure className="article-figure reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.src} alt={img.alt} width={img.w} height={img.h} loading="eager" fetchPriority="high" />
          </figure>
        ) : null}
        <div className="article-body">
          <ArticleBody article={article} />
        </div>
      </div>
      <ResearchFoot />
      <JsonLd data={schema} />
    </article>
  );
}
