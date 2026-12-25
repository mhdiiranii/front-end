import type { TableDefinition } from "../table";

export type ArticleTopicsRow = {
  article_id: string;
  topic_id: string;
};

export type ArticleTopicsTable = TableDefinition<
  ArticleTopicsRow,
  ArticleTopicsRow,
  [
    {
      foreignKeyName: "article_topics_article_id_fkey";
      columns: ["article_id"];
      isOneToOne: false;
      referencedRelation: "articles";
      referencedColumns: ["id"];
    },
    {
      foreignKeyName: "article_topics_topic_id_fkey";
      columns: ["topic_id"];
      isOneToOne: false;
      referencedRelation: "topics";
      referencedColumns: ["id"];
    },
  ]
>;
