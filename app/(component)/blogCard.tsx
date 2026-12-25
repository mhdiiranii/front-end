import Image from "next/image";
import Link from "next/link";
import { formatPublishedDate, type BlogPost } from "../data/blogs";
import { getTopicLabel } from "../data/topics";
import TopicTag from "./topicTag";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="topicCard h-full overflow-hidden rounded-2xl border border-[#E9E5DC] shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/blogs/${post.slug}`} className="block h-full">
        <Image
          src={post.image}
          width={1000}
          height={750}
          alt={`Illustration for ${post.title}`}
          className="aspect-[4/3] w-full object-cover"
        />
        <div className="flex h-full flex-col gap-3 p-5">
          <div className="flex flex-wrap gap-2">
            {post.topics.map((topic) => (
              <TopicTag key={topic} label={getTopicLabel(topic)} />
            ))}
          </div>
          <h2 className="head-3">{post.title}</h2>
          <p className="paragraph">{post.summary}</p>
          <p className="paragraph mt-auto text-sm">
            {formatPublishedDate(post.publishedAt)} · {post.readingMinutes} min read
          </p>
        </div>
      </Link>
    </article>
  );
}
