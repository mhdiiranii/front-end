import type { OptionalColumns, TableDefinition } from "../table";

export type TopicsRow = {
  cover_media_id: string | null;
  description: string | null;
  id: string;
  name: string;
  slug: string;
};

export type TopicsTable = TableDefinition<
  TopicsRow,
  OptionalColumns<TopicsRow, "cover_media_id" | "description" | "id">,
  [
    {
      foreignKeyName: "topics_cover_media_fk";
      columns: ["cover_media_id"];
      isOneToOne: false;
      referencedRelation: "media";
      referencedColumns: ["id"];
    },
  ]
>;
