/**
 * Display types shared between data modules and UI components.
 *
 * They are intentionally independent from the Supabase table types so
 * components never depend on database rows, column names or query shapes.
 */

export type ImageData = {
  src: string;
  alt: string;
  caption: string | null;
  credit: string | null;
};

export type TopicRef = {
  slug: string;
  label: string;
};

export type Topic = TopicRef & {
  image: ImageData;
};

export type SelectedTopic = string | "all";

export type Province = {
  slug: string;
  name: string;
  nameFa: string;
  capital: string;
};

export type PlaceCardData = {
  id: string;
  slug: string;
  name: string;
  location: string;
  summary: string;
  image: ImageData;
  topics: TopicRef[];
  isFeatured: boolean;
};

export type PlaceDetailData = {
  id: string;
  slug: string;
  name: string;
  subtitle: string | null;
  summary: string;
  location: string;
  region: string | null;
  province: string | null;
  provinceNameFa: string | null;
  placeType: string | null;
  bestSeason: string | null;
  overviewMarkdown: string | null;
  image: ImageData;
  topics: TopicRef[];
  gallery: ImageData[];
  isFeatured: boolean;
};

export type ArticleSourceData = {
  title: string;
  url: string;
  publisher: string | null;
  accessedAt: string | null;
};

export type ArticleCardData = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  image: ImageData;
  topics: TopicRef[];
  publishedAt: string | null;
  readingMinutes: number | null;
  isFeatured: boolean;
};

export type ArticleDetailData = ArticleCardData & {
  authorName: string | null;
  bodyMarkdown: string | null;
  inlineImages: ImageData[];
  sources: ArticleSourceData[];
};
