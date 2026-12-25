import Image from "next/image";
import Link from "next/link";
import { formatPublishedDate, type BlogPost } from "../data/blogs";
import { getTopicLabel } from "../data/topics";

export default function LatestCard({ post }: { post: BlogPost }) {
  return (
    <article>
      <Link
        href={`/blog/${post.slug}`}
        className="group flex flex-col gap-4 border-b border-stone py-4 sm:flex-row sm:items-center"
      >
        <Image
          src={post.image}
          width={1000}
          height={750}
          alt={`Illustration for ${post.title}`}
          className="aspect-[4/3] w-full rounded-2xl object-cover sm:w-56 sm:shrink-0"
        />
        <div className="flex w-full flex-col gap-2 p-2">
          <p className="eyebrow">{getTopicLabel(post.topics[0])}</p>
          <h3 className="head-3 transition-colors group-hover:text-button">
            {post.title}
          </h3>
          <p className="paragraph">{post.summary}</p>
          <p className="paragraph text-sm">
            {formatPublishedDate(post.publishedAt)} · {post.readingMinutes} min read
          </p>
          <span className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-button">
            Read Story <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
