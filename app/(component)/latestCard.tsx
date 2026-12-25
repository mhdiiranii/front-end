import Image from "next/image";
import Link from "next/link";
import { formatArticleMeta } from "../modules/format";
import type { ArticleCardData } from "../modules/types";

export default function LatestCard({ article }: { article: ArticleCardData }) {
  return (
    <article>
      <Link
        href={`/blog/${article.slug}`}
        className="group flex flex-col gap-4 border-b border-stone py-4 sm:flex-row sm:items-center"
      >
        <Image
          src={article.image.src}
          width={1000}
          height={750}
          alt={article.image.alt}
          className="aspect-[4/3] w-full rounded-2xl object-cover sm:w-56 sm:shrink-0"
        />
        <div className="flex w-full flex-col gap-2 p-2">
          <p className="eyebrow">{article.topics[0]?.label ?? "Journal"}</p>
          <h3 className="head-3 transition-colors group-hover:text-button">
            {article.title}
          </h3>
          <p className="paragraph">{article.summary}</p>
          <p className="paragraph text-sm">
            {formatArticleMeta(article.publishedAt, article.readingMinutes)}
          </p>
          <span className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-button">
            Read Story <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
