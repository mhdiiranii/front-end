import type { OptionalColumns, TableDefinition } from "../table";

export type ArticleSourcesRow = {
  accessed_at: string | null;
  article_id: string;
  id: string;
  position: number;
  publisher: string | null;
  title: string;
  url: string;
};

export type ArticleSourcesTable = TableDefinition<
  ArticleSourcesRow,
  OptionalColumns<ArticleSourcesRow, "accessed_at" | "id" | "publisher">,
  [
    {
      foreignKeyName: "article_sources_article_id_fkey";
      columns: ["article_id"];
      isOneToOne: false;
      referencedRelation: "articles";
      referencedColumns: ["id"];
    },
  ]
>;
