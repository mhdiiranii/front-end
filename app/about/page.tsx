import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TopicCard from "../(component)/topicCard";
import { getTopics } from "../modules/topics";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Roam Iran, a travel magazine exploring Iran through its places, people and stories.",
};

const editorialPrinciples = [
  {
    title: "Place and Context",
    description:
      "Connect each destination with the stories and traditions that give it meaning.",
  },
  {
    title: "Careful Storytelling",
    description:
      "Present historical context clearly and identify legendary accounts as mythology.",
  },
  {
    title: "Curious Travel",
    description:
      "Invite readers to explore Iran at their own pace through accessible stories.",
  },
];

export default async function AboutPage() {
  const topics = await getTopics();

  return (
    <main className="w-full px-4 pb-16 pt-8">
      <nav className="paragraph mb-8 flex items-center gap-2" aria-label="Breadcrumb">
        <Link className="text-button underline-offset-4 hover:underline" href="/">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">About</span>
      </nav>

      <section className="grid overflow-hidden rounded-3xl border border-stone bg-white lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col items-start justify-center gap-5 p-7 sm:p-12">
          <p className="eyebrow">About the Journal</p>
          <h1 className="head-2">About Roam Iran</h1>
          <p className="paragraph max-w-xl text-lg">
            A travel magazine exploring Iran through its places, people and
            stories.
          </p>
          <Link className="button inline-flex" href="/places">
            Explore Places <span aria-hidden="true">→</span>
          </Link>
        </div>
        <Image
          src="/home/Hero.webp"
          width={1400}
          height={1000}
          alt="A view representing Iran’s landscapes and cultural heritage"
          className="h-full min-h-72 w-full object-cover lg:min-h-[28rem]"
        />
      </section>

      <section className="my-14 grid gap-8 md:grid-cols-2">
        <article className="rounded-2xl bg-white p-6 sm:p-8">
          <h2 className="head-3 mb-4">Our Story</h2>
          <p className="paragraph">
            Roam Iran brings together travel writing and cultural storytelling.
            We look at the landscapes, historic places and living traditions
            that shape the experience of discovering Iran.
          </p>
        </article>
        <article className="rounded-2xl bg-white p-6 sm:p-8">
          <h2 className="head-3 mb-4">Our Approach</h2>
          <p className="paragraph">
            Each story starts with a place or an idea. Poetry, mythology and the
            lives of notable figures offer additional ways to understand the
            places we visit.
          </p>
        </article>
      </section>

      <section className="mb-14" aria-labelledby="about-topics-title">
        <div className="mb-6">
          <h2 id="about-topics-title" className="head-2 mb-3">
            Explore Our Topics
          </h2>
          <p className="paragraph">
            Choose a subject and find places and stories that match your
            interests.
          </p>
        </div>
        <TopicCard topics={topics} />
      </section>

      <section className="mb-14" aria-labelledby="editorial-principles-title">
        <h2 id="editorial-principles-title" className="head-2 mb-6">
          Editorial Principles
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {editorialPrinciples.map((principle) => (
            <article
              key={principle.title}
              className="rounded-2xl border border-stone bg-white p-6"
            >
              <h3 className="head-4 mb-3">{principle.title}</h3>
              <p className="paragraph">{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-head p-7 text-white sm:p-10">
        <h2 className="head-3 mb-3 text-white">Continue Exploring</h2>
        <p className="paragraph mb-5 text-white">
          Find a destination or read the latest stories from Iran.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link className="button bg-white text-head hover:bg-stone" href="/places">
            Explore Places
          </Link>
          <Link
            className="inline-flex items-center rounded-2xl border border-white px-6 py-4 font-sans text-white transition-colors hover:bg-white hover:text-head"
            href="/blog"
          >
            Visit the Blog
          </Link>
        </div>
      </section>
    </main>
  );
}
