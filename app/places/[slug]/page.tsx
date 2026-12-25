import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import BlogCard from "../../(component)/blogCard";
import DetailSkeleton from "../../(component)/detailSkeleton";
import ImageGallery from "../../(component)/imageGallery";
import MarkdownContent from "../../(component)/markdownContent";
import TopicTag from "../../(component)/topicTag";
import { getRelatedArticlesForPlace } from "../../modules/articles";
import { getPlaceBySlug } from "../../modules/places";
import type { PlaceDetailData } from "../../modules/types";

type Fact = {
  label: string;
  value: string;
  hint?: string;
};

function buildFacts(place: PlaceDetailData): Fact[] {
  const candidates: Array<Fact | null> = [
    place.placeType ? { label: "Place type", value: place.placeType } : null,
    place.province
      ? { label: "Province", value: place.province, hint: place.provinceNameFa ?? undefined }
      : null,
    place.region ? { label: "Region", value: place.region } : null,
    place.bestSeason ? { label: "Best season", value: place.bestSeason } : null,
    place.location ? { label: "Location", value: place.location } : null,
  ];
  const seen = new Set<string>();

  return candidates.filter((fact): fact is Fact => {
    if (!fact || seen.has(fact.value)) {
      return false;
    }

    seen.add(fact.value);
    return true;
  });
}

async function PlaceDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const place = await getPlaceBySlug(slug);

  if (!place) {
    notFound();
  }

  const relatedArticles = await getRelatedArticlesForPlace(place.id);
  const facts = buildFacts(place);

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
        <Link
          className="text-button underline-offset-4 hover:underline"
          href="/places"
        >
          Explore Places
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{place.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="flex flex-col items-start gap-4">
          {place.topics.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {place.topics.map((topic) => (
                <TopicTag key={topic.slug} label={topic.label} />
              ))}
            </div>
          )}
          <h1 className="head-2">{place.name}</h1>
          {place.subtitle && <p className="head-4">{place.subtitle}</p>}
          {place.location && <p className="paragraph text-sm">{place.location}</p>}
          {place.summary && <p className="paragraph text-lg">{place.summary}</p>}
          <Link
            className="font-sans font-semibold text-button underline-offset-4 hover:underline"
            href="/places"
          >
            ← Back to all places
          </Link>
        </div>

        <figure className="flex flex-col gap-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
            <Image
              src={place.image.src}
              alt={place.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          {(place.image.caption || place.image.credit) && (
            <figcaption className="paragraph px-1 text-sm">
              {place.image.caption}
              {place.image.credit ? ` Credit: ${place.image.credit}` : ""}
            </figcaption>
          )}
        </figure>
      </div>

      {facts.length > 0 && (
        <section className="mt-12" aria-labelledby="place-facts-title">
          <h2 id="place-facts-title" className="eyebrow mb-4">
            At a Glance
          </h2>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-2xl border border-stone bg-white p-4"
              >
                <dt className="paragraph text-xs font-semibold uppercase tracking-wide">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-display text-lg font-semibold text-head">
                  {fact.value}
                  {fact.hint && fact.hint !== fact.value ? (
                    <span
                      lang="fa"
                      className="ms-2 font-sans text-sm font-normal text-p"
                    >
                      {fact.hint}
                    </span>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {place.overviewMarkdown?.trim() && (
        <section className="mt-12 max-w-3xl" aria-labelledby="place-overview-title">
          <h2 id="place-overview-title" className="head-2 mb-5">
            Overview
          </h2>
          <MarkdownContent markdown={place.overviewMarkdown} />
        </section>
      )}

      {place.gallery.length > 0 && (
        <section className="mt-14" aria-labelledby="place-gallery-title">
          <h2 id="place-gallery-title" className="head-2 mb-6">
            Gallery
          </h2>
          <ImageGallery
            images={place.gallery}
            label={`${place.name} gallery`}
          />
        </section>
      )}

      {relatedArticles.length > 0 && (
        <section className="mt-14" aria-labelledby="place-stories-title">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h2 id="place-stories-title" className="head-2">
              Stories from {place.name}
            </h2>
            <Link href="/blog" className="link">
              View All Stories
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((article) => (
              <BlogCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export default function PlaceDetailsPage({ params }: PageProps<"/places/[slug]">) {
  return (
    <main className="w-full px-4 pb-16 pt-8">
      <Suspense fallback={<DetailSkeleton />}>
        <PlaceDetails params={params} />
      </Suspense>
    </main>
  );
}
