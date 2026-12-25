import type { OptionalColumns, TableDefinition } from "../table";

export type ArticlesRow = {
  author_name: string | null;
  body_markdown: string | null;
  cover_media_id: string | null;
  id: string;
  is_featured: boolean;
  published_at: string | null;
  reading_minutes: number | null;
  slug: string;
  status: string;
  summary: string | null;
  title: string;
};

export type ArticlesTable = TableDefinition<
  ArticlesRow,
  OptionalColumns<
    ArticlesRow,
    | "author_name"
    | "body_markdown"
    | "cover_media_id"
    | "id"
    | "is_featured"
    | "published_at"
    | "reading_minutes"
    | "status"
    | "summary"
  >,
  [
    {
      foreignKeyName: "articles_cover_media_fk";
      columns: ["cover_media_id"];
      isOneToOne: false;
      referencedRelation: "media";
      referencedColumns: ["id"];
    },
  ]
>;
