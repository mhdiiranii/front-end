"use client";

import Image from "next/image";
import Link from "next/link";
import BlogCard from "../(component)/blogCard";
import TopicFilter from "../(component)/topicFilter";
import { BLOGS, formatPublishedDate } from "../data/blogs";
import { getTopicLabel } from "../data/topics";
import { useTopicFilter } from "../hooks/useTopicFilter";
import TopicTag from "../(component)/topicTag";

const featuredStory = BLOGS[0];
const stories = BLOGS.filter((story) => story.slug !== featuredStory.slug);

export default function BlogsPage() {
  const { selectedTopic, selectTopic } = useTopicFilter();
  const visibleStories =
    selectedTopic === "all"
      ? stories
      : stories.filter((story) => story.topics.includes(selectedTopic));
  const showFeaturedStory =
    selectedTopic === "all" || featuredStory.topics.includes(selectedTopic);

  return (
    <main className="w-full px-4 pb-16 pt-8">
      <nav className="paragraph mb-8 flex items-center gap-2" aria-label="Breadcrumb">
        <Link className="text-button underline-offset-4 hover:underline" href="/">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Blog</span>
      </nav>

      <header className="mb-10">
        <p className="mb-3 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-button">
          Roam Iran Journal
        </p>
        <h1 className="head-2 mb-4">Travel Stories</h1>
        <p className="paragraph max-w-2xl">
          Stories of Iran’s places, people and traditions.
        </p>
      </header>

      {showFeaturedStory && (
        <section className="mb-12" aria-labelledby="featured-story-title">
          <div className="grid overflow-hidden rounded-3xl border border-[#E9E5DC] bg-white md:grid-cols-2">
            <Image
              src={featuredStory.image}
              width={1200}
              height={900}
              alt={`Illustration for ${featuredStory.title}`}
              className="h-full min-h-72 w-full object-cover md:min-h-[26rem]"
            />
            <div className="flex flex-col items-start gap-4 p-6 sm:p-9">
              <p className="font-sans text-sm font-semibold uppercase tracking-[0.16em] text-button">
                Featured Story
              </p>
              <div className="flex flex-wrap gap-2">
                {featuredStory.topics.map((topic) => (
                  <TopicTag key={topic} label={getTopicLabel(topic)} />
                ))}
              </div>
              <h2 id="featured-story-title" className="head-2">
                {featuredStory.title}
              </h2>
              <p className="paragraph">{featuredStory.summary}</p>
              <p className="paragraph text-sm">
                {formatPublishedDate(featuredStory.publishedAt)} · {featuredStory.readingMinutes} min read
              </p>
              <Link className="button mt-2 inline-flex" href={`/blogs/${featuredStory.slug}`}>
                Read the Story <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="mb-10" aria-labelledby="topic-filter-title">
        <h2 id="topic-filter-title" className="mb-4 font-display text-xl font-semibold text-head">
          Filter by Topic
        </h2>
        <TopicFilter selectedTopic={selectedTopic} onSelect={selectTopic} />
      </section>

      <section aria-labelledby="stories-list-title">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 id="stories-list-title" className="head-2 text-3xl">
            All Stories
          </h2>
          <p className="paragraph" aria-live="polite">
            {visibleStories.length} {visibleStories.length === 1 ? "story" : "stories"}
          </p>
        </div>

        {visibleStories.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleStories.map((story) => (
              <BlogCard key={story.slug} post={story} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E9E5DC] bg-white px-6 py-10 text-center">
            <h3 className="head-3 mb-3">No stories found</h3>
            <p className="paragraph mb-6">
              There are no stories in this topic yet.
            </p>
            <button
              className="button"
              onClick={() => selectTopic("all")}
              type="button"
            >
              View all stories
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
