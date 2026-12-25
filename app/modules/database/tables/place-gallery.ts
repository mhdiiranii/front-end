import type { TableDefinition } from "../table";

export type PlaceGalleryRow = {
  media_id: string;
  place_id: string;
  position: number;
};

export type PlaceGalleryTable = TableDefinition<
  PlaceGalleryRow,
  PlaceGalleryRow,
  [
    {
      foreignKeyName: "place_gallery_media_id_fkey";
      columns: ["media_id"];
      isOneToOne: false;
      referencedRelation: "media";
      referencedColumns: ["id"];
    },
    {
      foreignKeyName: "place_gallery_place_id_fkey";
      columns: ["place_id"];
      isOneToOne: false;
      referencedRelation: "places";
      referencedColumns: ["id"];
    },
  ]
>;
