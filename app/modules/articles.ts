import { cacheLife, cacheTag } from "next/cache";
import { createSupabaseServerClient } from "../lib/supabase/server";
import { mapImage } from "./media";
import { mapTopicRefs } from "./topics";
import type {
  ArticleCardData,
  ArticleDetailData,
  SelectedTopic,
} from "./types";

export async function getArticles(): Promise<ArticleCardData[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("articles");

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("articles")
    .select(
      "id, slug, title, summary, published_at, reading_minutes, is_featured, media!articles_cover_media_fk(storage_path, alt_text, caption, credit), topics(slug, name)",
    )
    .eq("status", "published")
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("title", { ascending: true });

  if (error) {
    throw new Error(`Failed to load articles: ${error.message}`);
  }

  return (data ?? []).map((article) => ({
    id: article.id,
    slug: article.slug,
    title: article.title,
    summary: article.summary ?? "",
    image: mapImage(article.media, `Illustration for ${article.title}`),
    topics: mapTopicRefs(article.topics),
    publishedAt: article.published_at,
    readingMinutes: article.reading_minutes,
    isFeatured: article.is_featured,
  }));
}

export async function getArticleBySlug(
  slug: string,
): Promise<ArticleDetailData | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("articles");

  const supabase = createSupabaseServerClient();
  const { data: article, error } = await supabase
    .from("articles")
    .select(
      "id, slug, title, summary, body_markdown, author_name, published_at, reading_minutes, is_featured, media!articles_cover_media_fk(storage_path, alt_text, caption, credit), topics(slug, name), article_media(position, media!article_media_media_id_fkey(storage_path, alt_text, caption, credit)), article_sources(title, url, publisher, accessed_at, position)",
    )
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to load article "${slug}": ${error.message}`);
  }

  if (!article) {
    return null;
  }

  const inlineImages = [...article.article_media]
    .sort((first, second) => first.position - second.position)
    .flatMap((item) =>
      item.media
        ? [mapImage(item.media, `Illustration for ${article.title}`)]
        : [],
    );

  const sources = [...article.article_sources]
    .sort((first, second) => first.position - second.position)
    .map((source) => ({
      title: source.title,
      url: source.url,
      publisher: source.publisher,
      accessedAt: source.accessed_at,
    }));

  return {
    id: article.id,
    slug: article.slug,
    title: article.title,
    summary: article.summary ?? "",
    image: mapImage(article.media, `Illustration for ${article.title}`),
    topics: mapTopicRefs(article.topics),
    publishedAt: article.published_at,
    readingMinutes: article.reading_minutes,
    isFeatured: article.is_featured,
    authorName: article.author_name,
    bodyMarkdown: article.body_markdown,
    inlineImages,
    sources,
  };
}

export function filterArticlesByTopic(
  articles: readonly ArticleCardData[],
  topic: SelectedTopic,
): ArticleCardData[] {
  if (topic === "all") {
    return [...articles];
  }

  return articles.filter((article) =>
    article.topics.some((item) => item.slug === topic),
  );
}

export async function getRelatedArticlesForPlace(
  placeId: string,
): Promise<ArticleCardData[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("articles");
  cacheTag("places");

  const supabase = createSupabaseServerClient();
  const { data: links, error } = await supabase
    .from("article_places")
    .select("article_id, is_primary")
    .eq("place_id", placeId)
    .order("is_primary", { ascending: false });

  if (error) {
    throw new Error(`Failed to load related articles: ${error.message}`);
  }

  if (!links?.length) {
    return [];
  }

  const articles = await getArticles();
  const articlesById = new Map(
    articles.map((article) => [article.id, article]),
  );

  return links.flatMap((link) => {
    const article = articlesById.get(link.article_id);
    return article ? [article] : [];
  });
}
