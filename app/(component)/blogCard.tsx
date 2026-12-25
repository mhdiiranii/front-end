import Image from "next/image";
import Link from "next/link";
import { formatArticleMeta } from "../modules/format";
import type { ArticleCardData } from "../modules/types";
import TopicTag from "./topicTag";

export default function BlogCard({ article }: { article: ArticleCardData }) {
  return (
    <article className="topicCard h-full overflow-hidden rounded-2xl border border-stone shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/blog/${article.slug}`} className="block h-full">
        <Image
          src={article.image.src}
          width={1000}
          height={750}
          alt={article.image.alt}
          className="aspect-[4/3] w-full object-cover"
        />
        <div className="flex h-full flex-col gap-3 p-5">
          <div className="flex flex-wrap gap-2">
            {article.topics.map((topic) => (
              <TopicTag key={topic.slug} label={topic.label} />
            ))}
          </div>
          <h2 className="head-3">{article.title}</h2>
          <p className="paragraph">{article.summary}</p>
          <p className="paragraph mt-auto text-sm">
            {formatArticleMeta(article.publishedAt, article.readingMinutes)}
          </p>
        </div>
      </Link>
    </article>
  );
}
