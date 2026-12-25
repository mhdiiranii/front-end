import Image from "next/image";
import Link from "next/link";
import BlogCard from "../(component)/blogCard";
import LatestCard from "../(component)/latestCard";
import PlaceCard from "../(component)/placeCard";
import TopicCard from "../(component)/topicCard";
import { BLOGS, FEATURED_STORY, LATEST_STORIES } from "../data/blogs";
import { FEATURED_PLACES } from "../data/places";
import { getTopics } from "../data/topics";

const featuredStories = BLOGS.filter((story) => story.isFeatured);

export default async function Home() {
  const topics = await getTopics();

  return (
    <main className="flex w-full flex-col gap-14 px-4 pb-16 pt-8">
      <section
        className="relative h-[70vh] min-h-[420px] w-full overflow-hidden rounded-3xl sm:h-[78vh] lg:h-[86vh]"
        aria-labelledby="home-hero-title"
      >
        <Image
          src="/home/Hero.webp"
          alt="A scenic view of Iran’s landscapes and cultural heritage"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-black/65 from-10% via-black/45 via-65% to-black/10"
        />
        <div className="absolute inset-0 flex items-center">
          <div className="flex max-w-2xl flex-col items-start gap-4 px-6 sm:px-10 lg:px-16">
            <p className="eyebrow text-white">Featured Story</p>
            <h1 id="home-hero-title" className="head-1">
              Discover Iran Through Its Places and Stories
            </h1>
            <p className="paragraph max-w-xl text-white">
              Explore the landscapes, history, myths, literature, and people
              that shape Iran.
            </p>
            <Link className="button mt-2" href={`/blog/${FEATURED_STORY.slug}`}>
              Read the Story <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-6" aria-labelledby="explore-topics-title">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <h2 id="explore-topics-title" className="head-2">
            Explore by Interest
          </h2>
          <p className="paragraph">Choose a topic to explore</p>
        </div>
        <TopicCard topics={topics} />
      </section>

      <section className="flex flex-col gap-6" aria-labelledby="featured-places-title">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="featured-places-title" className="head-2">
            Featured Places
          </h2>
          <Link href="/places" className="link">
            View All Places
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PLACES.map((place) => (
            <PlaceCard key={place.slug} place={place} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6" aria-labelledby="featured-stories-title">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="featured-stories-title" className="head-2">
            Featured Stories
          </h2>
          <Link href="/blog" className="link">
            View All Stories
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredStories.map((story) => (
            <BlogCard key={story.slug} post={story} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6" aria-labelledby="latest-stories-title">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="latest-stories-title" className="head-2">
            Latest Stories
          </h2>
          <Link href="/blog" className="link">
            View All Stories
          </Link>
        </div>
        <div className="flex flex-col">
          {LATEST_STORIES.map((post) => (
            <LatestCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section
        className="flex w-full flex-col gap-4 rounded-2xl bg-head p-8"
        aria-labelledby="about-preview-title"
      >
        <h2 id="about-preview-title" className="head-3 text-white">
          About Roam Iran
        </h2>
        <p className="paragraph text-white">
          A travel journal connecting Iran’s places with its stories.
        </p>
        <div>
          <Link
            className="font-sans font-semibold text-white underline-offset-4 transition-colors hover:text-stone hover:underline"
            href="/about"
          >
            Discover our story →
          </Link>
        </div>
      </section>
    </main>
  );
}
