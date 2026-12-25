import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import EmptyState from "../(component)/emptyState";
import ListingSkeleton from "../(component)/listingSkeleton";
import PlaceCard from "../(component)/placeCard";
import TopicFilter from "../(component)/topicFilter";
import { filterPlacesByTopic, getPlaces } from "../modules/places";
import { getSelectedTopic, getTopics } from "../modules/topics";

export const metadata: Metadata = {
  title: "Explore Places",
  description:
    "Discover Iran through its landscapes, heritage and stories. Filter places by nature, history, mythology and more.",
};

async function PlacesResults({
  searchParams,
}: {
  searchParams: PageProps<"/places">["searchParams"];
}) {
  const params = await searchParams;
  const [topics, places] = await Promise.all([getTopics(), getPlaces()]);
  const selectedTopic = getSelectedTopic(params.topic, topics);
  const activeTopic = topics.find((topic) => topic.slug === selectedTopic);
  const visiblePlaces = filterPlacesByTopic(places, selectedTopic);

  return (
    <>
      <section className="mb-10" aria-labelledby="topic-filter-title">
        <h2
          id="topic-filter-title"
          className="mb-4 font-display text-xl font-semibold text-head"
        >
          Filter by Topic
        </h2>
        <TopicFilter
          topics={topics}
          selectedTopic={selectedTopic}
          basePath="/places"
        />
      </section>

      <section aria-labelledby="places-list-title">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 id="places-list-title" className="head-2 text-3xl">
            {activeTopic ? activeTopic.label : "All Places"}
          </h2>
          <p className="paragraph" aria-live="polite">
            {visiblePlaces.length} {visiblePlaces.length === 1 ? "place" : "places"}
          </p>
        </div>

        {visiblePlaces.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePlaces.map((place) => (
              <PlaceCard key={place.slug} place={place} />
            ))}
          </div>
        ) : (
          <EmptyState
            title={selectedTopic === "all" ? "No places yet" : "No places found"}
            description={
              selectedTopic === "all"
                ? "Published places will appear here once available."
                : "There are no places in this topic yet."
            }
            action={
              <Link className="button" href="/places">
                View all places
              </Link>
            }
          />
        )}
      </section>
    </>
  );
}

export default function PlacesPage({ searchParams }: PageProps<"/places">) {
  return (
    <main className="w-full px-4 pb-16 pt-8">
      <nav className="paragraph mb-8 flex items-center gap-2" aria-label="Breadcrumb">
        <Link className="text-button underline-offset-4 hover:underline" href="/">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Explore Places</span>
      </nav>

      <header className="mb-10">
        <p className="eyebrow mb-3">Destination Guide</p>
        <h1 className="head-2 mb-4">Explore Places</h1>
        <p className="paragraph max-w-2xl">
          Discover Iran through its landscapes, heritage and stories.
        </p>
      </header>

      <Suspense fallback={<ListingSkeleton />}>
        <PlacesResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
