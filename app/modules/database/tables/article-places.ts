import type { OptionalColumns, TableDefinition } from "../table";

export type ArticlePlacesRow = {
  article_id: string;
  is_primary: boolean;
  place_id: string;
};

export type ArticlePlacesTable = TableDefinition<
  ArticlePlacesRow,
  OptionalColumns<ArticlePlacesRow, "is_primary">,
  [
    {
      foreignKeyName: "article_places_article_id_fkey";
      columns: ["article_id"];
      isOneToOne: false;
      referencedRelation: "articles";
      referencedColumns: ["id"];
    },
    {
      foreignKeyName: "article_places_place_id_fkey";
      columns: ["place_id"];
      isOneToOne: false;
      referencedRelation: "places";
      referencedColumns: ["id"];
    },
  ]
>;
