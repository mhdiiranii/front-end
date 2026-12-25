import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import DetailSkeleton from "../../(component)/detailSkeleton";
import TopicTag from "../../(component)/topicTag";
import { getPlaceBySlug } from "../../data/places";
import { getTopicLabel } from "../../data/topics";

async function PlaceDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const place = getPlaceBySlug(slug);

  if (!place) {
    notFound();
  }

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
          <div className="flex flex-wrap gap-2">
            {place.topics.map((topic) => (
              <TopicTag key={topic} label={getTopicLabel(topic)} />
            ))}
          </div>
          <h1 className="head-2">{place.name}</h1>
          <p className="paragraph text-sm">{place.location}</p>
          <p className="paragraph text-lg">{place.summary}</p>
          <Link
            className="font-sans font-semibold text-button underline-offset-4 hover:underline"
            href="/places"
          >
            ← Back to all places
          </Link>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
          <Image
            src={place.image}
            alt={`View of ${place.name}`}
            fill
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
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
