import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import DetailSkeleton from "../../(component)/detailSkeleton";
import TopicTag from "../../(component)/topicTag";
import { formatPublishedDate, getBlogBySlug } from "../../data/blogs";
import { getTopicLabel } from "../../data/topics";

async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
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
        <Link className="text-button underline-offset-4 hover:underline" href="/blog">
          Blog
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{post.title}</span>
      </nav>

      <header className="mb-8 flex max-w-3xl flex-col items-start gap-4">
        <div className="flex flex-wrap gap-2">
          {post.topics.map((topic) => (
            <TopicTag key={topic} label={getTopicLabel(topic)} />
          ))}
        </div>
        <h1 className="head-2">{post.title}</h1>
        <p className="paragraph text-lg">{post.summary}</p>
        <p className="paragraph text-sm">
          {formatPublishedDate(post.publishedAt)} · {post.readingMinutes} min read
        </p>
      </header>

      <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-3xl">
        <Image
          src={post.image}
          alt={`Illustration for ${post.title}`}
          fill
          priority
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="object-cover"
        />
      </div>

      <Link
        className="font-sans font-semibold text-button underline-offset-4 hover:underline"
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
        <Article params={params} />
      </Suspense>
    </main>
  );
}
