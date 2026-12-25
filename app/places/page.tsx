"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PlaceCard, { type PlaceCardData } from "../(component)/placeCard";
import { isTopicSlug, TOPICS, type TopicSlug } from "../data/topics";

const places: PlaceCardData[] = [
  {
    slug: "shiraz",
    name: "Shiraz",
    location: "Fars, Iran",
    summary: "A city of gardens, poetry and Persian heritage.",
    image: "/home/Hero.webp",
    topics: ["poetry-literature", "history", "culture-traditions"],
  },
  {
    slug: "mount-damavand",
    name: "Mount Damavand",
    location: "Mazandaran, Iran",
    summary: "A striking peak shaped by landscape and legend.",
    image: "/home/Hero.webp",
    topics: ["nature", "mythology"],
  },
  {
    slug: "masuleh",
    name: "Masuleh",
    location: "Gilan, Iran",
    summary: "A hillside village with stepped streets and mountain views.",
    image: "/home/Hero.webp",
    topics: ["nature", "culture-traditions"],
  },
  {
    slug: "tus",
    name: "Tus",
    location: "Razavi Khorasan, Iran",
    summary: "Explore the home of Ferdowsi’s literary legacy.",
    image: "/home/Hero.webp",
    topics: ["history", "poetry-literature", "notable-figures"],
  },
  {
    slug: "persepolis",
    name: "Persepolis",
    location: "Fars, Iran",
    summary: "Ancient ceremonial ruins set amid the plains of Fars.",
    image: "/home/Hero.webp",
    topics: ["history", "culture-traditions"],
  },
  {
    slug: "yazd",
    name: "Yazd",
    location: "Yazd, Iran",
    summary: "An adobe city known for windcatchers and winding lanes.",
    image: "/home/Hero.webp",
    topics: ["history", "culture-traditions"],
  },
  {
    slug: "kashan",
    name: "Kashan",
    location: "Isfahan, Iran",
    summary: "Discover gardens and historic houses in central Iran.",
    image: "/home/Hero.webp",
    topics: ["nature", "history", "culture-traditions"],
  },
  {
    slug: "hamedan",
    name: "Hamedan",
    location: "Hamedan, Iran",
    summary: "A historic city linked to notable figures of Persian learning.",
    image: "/home/Hero.webp",
    topics: ["history", "notable-figures"],
  },
  {
    slug: "abyaneh",
    name: "Abyaneh",
    location: "Isfahan, Iran",
    summary: "A mountain village with distinctive earthen architecture.",
    image: "/home/Hero.webp",
    topics: ["nature", "history", "culture-traditions"],
  },
];

export default function PlacesPage() {
  const [selectedTopic, setSelectedTopic] = useState<TopicSlug | "all">("all");

  useEffect(() => {
    const syncTopicFromUrl = () => {
      const topicFromUrl = new URLSearchParams(window.location.search).get("topic");
      setSelectedTopic(isTopicSlug(topicFromUrl) ? topicFromUrl : "all");
    };

    syncTopicFromUrl();
    window.addEventListener("popstate", syncTopicFromUrl);

    return () => window.removeEventListener("popstate", syncTopicFromUrl);
  }, []);

  const activeTopic = TOPICS.find((topic) => topic.slug === selectedTopic);
  const visiblePlaces = activeTopic
    ? places.filter((place) => place.topics.includes(activeTopic.slug))
    : places;

  const selectTopic = (topicSlug: TopicSlug | "all") => {
    setSelectedTopic(topicSlug);

    const nextUrl = new URL(window.location.href);
    if (topicSlug === "all") {
      nextUrl.searchParams.delete("topic");
    } else {
      nextUrl.searchParams.set("topic", topicSlug);
    }

    window.history.pushState(null, "", `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`);
  };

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
        <p className="mb-3 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-button">
          Destination Guide
        </p>
        <h1 className="head-2 mb-4">Explore Places</h1>
        <p className="paragraph max-w-2xl">
          Discover Iran through its landscapes, heritage and stories.
        </p>
      </header>

      <section className="mb-10" aria-labelledby="topic-filter-title">
        <h2 id="topic-filter-title" className="mb-4 font-display text-xl font-semibold text-head">
          Filter by Topic
        </h2>
        <nav className="flex flex-wrap gap-2" aria-label="Filter places by topic">
          <button
            aria-pressed={selectedTopic === "all"}
            className={`rounded-full border px-4 py-2 font-sans text-sm transition-colors ${
              selectedTopic === "all"
                ? "border-button bg-button text-white"
                : "border-[#E9E5DC] bg-white text-head hover:border-button"
            }`}
            onClick={() => selectTopic("all")}
            type="button"
          >
            All
          </button>
          {TOPICS.map((topic) => {
            const isActive = selectedTopic === topic.slug;

            return (
              <button
                key={topic.slug}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-2 font-sans text-sm transition-colors ${
                  isActive
                    ? "border-button bg-button text-white"
                    : "border-[#E9E5DC] bg-white text-head hover:border-button"
                }`}
                onClick={() => selectTopic(topic.slug)}
                type="button"
              >
                {topic.label}
              </button>
            );
          })}
        </nav>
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
          <div className="rounded-2xl border border-[#E9E5DC] bg-white px-6 py-10 text-center">
            <h3 className="head-3 mb-3">No places found</h3>
            <p className="paragraph mb-6">
              There are no places in this topic yet.
            </p>
            <Link className="button inline-flex" href="/places">
              View all places
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
