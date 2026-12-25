import type { OptionalColumns, TableDefinition } from "../table";

export type PlacesRow = {
  best_season: string | null;
  cover_media_id: string | null;
  id: string;
  is_featured: boolean;
  location: string | null;
  name: string;
  overview_markdown: string | null;
  place_type: string | null;
  province: string | null;
  province_id: string | null;
  region: string | null;
  slug: string;
  status: string;
  subtitle: string | null;
  summary: string | null;
};

export type PlacesTable = TableDefinition<
  PlacesRow,
  OptionalColumns<
    PlacesRow,
    | "best_season"
    | "cover_media_id"
    | "id"
    | "is_featured"
    | "location"
    | "overview_markdown"
    | "place_type"
    | "province"
    | "province_id"
    | "region"
    | "status"
    | "subtitle"
    | "summary"
  >,
  [
    {
      foreignKeyName: "places_cover_media_fk";
      columns: ["cover_media_id"];
      isOneToOne: false;
      referencedRelation: "media";
      referencedColumns: ["id"];
    },
    {
      foreignKeyName: "places_province_id_fkey";
      columns: ["province_id"];
      isOneToOne: false;
      referencedRelation: "provinces";
      referencedColumns: ["id"];
    },
  ]
>;
