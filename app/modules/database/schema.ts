import type { ArticleMediaTable } from "./tables/article-media";
import type { ArticlePlacesTable } from "./tables/article-places";
import type { ArticleSourcesTable } from "./tables/article-sources";
import type { ArticleTopicsTable } from "./tables/article-topics";
import type { ArticlesTable } from "./tables/articles";
import type { MediaTable } from "./tables/media";
import type { PlaceGalleryTable } from "./tables/place-gallery";
import type { PlaceTopicsTable } from "./tables/place-topics";
import type { PlacesTable } from "./tables/places";
import type { ProvincesTable } from "./tables/provinces";
import type { TopicsTable } from "./tables/topics";

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14";
  };
  public: {
    Tables: {
      article_media: ArticleMediaTable;
      article_places: ArticlePlacesTable;
      article_sources: ArticleSourcesTable;
      article_topics: ArticleTopicsTable;
      articles: ArticlesTable;
      media: MediaTable;
      place_gallery: PlaceGalleryTable;
      place_topics: PlaceTopicsTable;
      places: PlacesTable;
      provinces: ProvincesTable;
      topics: TopicsTable;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
