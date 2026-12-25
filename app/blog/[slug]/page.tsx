import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import DetailSkeleton from "../../(component)/detailSkeleton";
import ImageGallery from "../../(component)/imageGallery";
import MarkdownContent from "../../(component)/markdownContent";
import PlaceCard from "../../(component)/placeCard";
import TopicTag from "../../(component)/topicTag";
import { getArticleBySlug } from "../../modules/articles";
import { formatArticleMeta, formatDate } from "../../modules/format";
import { getRelatedPlacesForArticle } from "../../modules/places";

async function ArticleDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedPlaces = await getRelatedPlacesForArticle(article.id);

  return (
    <article>
      <nav
        className="paragraph mb-8 flex flex-wrap items-center gap-2"
        aria-label="Breadcrumb"
      >
        <Link className="text-button underline-offset-4 hover:underline" href="/">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link className="text-button underline-offset-4 hover:underline" href="/blog">
          Blog
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{article.title}</span>
      </nav>

      <header className="mb-8 flex max-w-3xl flex-col items-start gap-4">
        {article.topics.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {article.topics.map((topic) => (
              <TopicTag key={topic.slug} label={topic.label} />
            ))}
          </div>
        )}
        <h1 className="head-2">{article.title}</h1>
        {article.summary && <p className="paragraph text-lg">{article.summary}</p>}
        <p className="paragraph text-sm">
          {article.authorName ? (
            <>
              <span className="font-medium text-head">{article.authorName}</span>
              <span aria-hidden="true"> · </span>
            </>
          ) : null}
          {formatArticleMeta(article.publishedAt, article.readingMinutes)}
        </p>
      </header>

      <figure className="mb-10 flex flex-col gap-2">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl">
          <Image
            src={article.image.src}
            alt={article.image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>
        {(article.image.caption || article.image.credit) && (
          <figcaption className="paragraph px-1 text-sm">
            {article.image.caption}
            {article.image.credit ? ` Credit: ${article.image.credit}` : ""}
          </figcaption>
        )}
      </figure>

      {article.bodyMarkdown?.trim() && (
        <section className="max-w-3xl" aria-label="Article body">
          <MarkdownContent markdown={article.bodyMarkdown} />
        </section>
      )}

      {article.inlineImages.length > 0 && (
        <section className="mt-14" aria-labelledby="article-illustrations-title">
          <h2 id="article-illustrations-title" className="head-3 mb-5">
            Illustrations
          </h2>
          <ImageGallery
            images={article.inlineImages}
            label={`Illustrations for ${article.title}`}
          />
        </section>
      )}

      {article.sources.length > 0 && (
        <section className="mt-12 max-w-3xl" aria-labelledby="article-sources-title">
          <h2 id="article-sources-title" className="head-3 mb-4">
            Sources
          </h2>
          <ol className="flex flex-col gap-3">
            {article.sources.map((source, index) => {
              const accessedAt = formatDate(source.accessedAt);

              return (
                <li key={`${source.url}-${index}`} className="paragraph">
                  <a
                    className="font-medium text-button underline-offset-4 hover:underline"
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {source.title}
                  </a>
                  {source.publisher ? (
                    <span> — {source.publisher}</span>
                  ) : null}
                  {accessedAt ? (
                    <span className="block text-sm">Accessed {accessedAt}</span>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {relatedPlaces.length > 0 && (
        <section className="mt-14" aria-labelledby="article-related-places-title">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h2 id="article-related-places-title" className="head-2">
              Related Places
            </h2>
            <Link href="/places" className="link">
              Explore Places
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPlaces.map((place) => (
              <PlaceCard key={place.slug} place={place} />
            ))}
          </div>
        </section>
      )}

      <Link
        className="mt-10 inline-block font-sans font-semibold text-button underline-offset-4 hover:underline"
        href="/blog"
      >
        ← Back to all stories
      </Link>
    </article>
  );
}

export default function BlogArticlePage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <main className="w-full px-4 pb-16 pt-8">
      <Suspense fallback={<DetailSkeleton />}>
        <ArticleDetails params={params} />
      </Suspense>
    </main>
  );
}
