import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import BlogCard from "../(component)/blogCard";
import EmptyState from "../(component)/emptyState";
import ListingSkeleton from "../(component)/listingSkeleton";
import TopicFilter from "../(component)/topicFilter";
import TopicTag from "../(component)/topicTag";
import { filterArticlesByTopic, getArticles } from "../modules/articles";
import { formatArticleMeta } from "../modules/format";
import { getSelectedTopic, getTopics } from "../modules/topics";

export const metadata: Metadata = {
  title: "Blog",
  description: "Stories of Iran’s places, people and traditions.",
};

async function BlogResults({
  searchParams,
}: {
  searchParams: PageProps<"/blog">["searchParams"];
}) {
  const params = await searchParams;
  const [topics, articles] = await Promise.all([getTopics(), getArticles()]);
  const selectedTopic = getSelectedTopic(params.topic, topics);
  const activeTopic = topics.find((topic) => topic.slug === selectedTopic);
  const featuredStory = articles.find((article) => article.isFeatured) ?? null;
  const showFeaturedStory =
    featuredStory !== null &&
    (selectedTopic === "all" ||
      featuredStory.topics.some((topic) => topic.slug === selectedTopic));
  const listArticles = featuredStory
    ? articles.filter((article) => article.slug !== featuredStory.slug)
    : articles;
  const visibleStories = filterArticlesByTopic(listArticles, selectedTopic);

  return (
    <>
      {featuredStory && showFeaturedStory && (
        <section className="mb-12" aria-labelledby="featured-story-title">
          <div className="grid overflow-hidden rounded-3xl border border-stone bg-white md:grid-cols-2">
            <Image
              src={featuredStory.image.src}
              width={1200}
              height={900}
              alt={featuredStory.image.alt}
              className="h-full min-h-72 w-full object-cover md:min-h-[26rem]"
            />
            <div className="flex flex-col items-start gap-4 p-6 sm:p-9">
              <p className="eyebrow">Featured Story</p>
              {featuredStory.topics.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {featuredStory.topics.map((topic) => (
                    <TopicTag key={topic.slug} label={topic.label} />
                  ))}
                </div>
              )}
              <h2 id="featured-story-title" className="head-2">
                {featuredStory.title}
              </h2>
              <p className="paragraph">{featuredStory.summary}</p>
              <p className="paragraph text-sm">
                {formatArticleMeta(
                  featuredStory.publishedAt,
                  featuredStory.readingMinutes,
                )}
              </p>
              <Link
                className="button mt-2 inline-flex"
                href={`/blog/${featuredStory.slug}`}
              >
                Read the Story <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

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
          basePath="/blog"
        />
      </section>

      <section aria-labelledby="stories-list-title">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 id="stories-list-title" className="head-2 text-3xl">
            {activeTopic ? activeTopic.label : "All Stories"}
          </h2>
          <p className="paragraph" aria-live="polite">
            {visibleStories.length}{" "}
            {visibleStories.length === 1 ? "story" : "stories"}
          </p>
        </div>

        {visibleStories.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleStories.map((article) => (
              <BlogCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <EmptyState
            title={selectedTopic === "all" ? "No stories yet" : "No stories found"}
            description={
              selectedTopic === "all"
                ? "Published stories will appear here once available."
                : "There are no stories in this topic yet."
            }
            action={
              <Link className="button" href="/blog">
                View all stories
              </Link>
            }
          />
        )}
      </section>
    </>
  );
}

export default function BlogPage({ searchParams }: PageProps<"/blog">) {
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
        <p className="eyebrow mb-3">Roam Iran Journal</p>
        <h1 className="head-2 mb-4">Travel Stories</h1>
        <p className="paragraph max-w-2xl">
          Stories of Iran’s places, people and traditions.
        </p>
      </header>

      <Suspense fallback={<ListingSkeleton />}>
        <BlogResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
