import type { TableDefinition } from "../table";

export type ArticleMediaRow = {
  article_id: string;
  media_id: string;
  position: number;
};

export type ArticleMediaTable = TableDefinition<
  ArticleMediaRow,
  ArticleMediaRow,
  [
    {
      foreignKeyName: "article_media_article_id_fkey";
      columns: ["article_id"];
      isOneToOne: false;
      referencedRelation: "articles";
      referencedColumns: ["id"];
    },
    {
      foreignKeyName: "article_media_media_id_fkey";
      columns: ["media_id"];
      isOneToOne: false;
      referencedRelation: "media";
      referencedColumns: ["id"];
    },
  ]
>;
