import type { TableDefinition } from "../table";

export type PlaceTopicsRow = {
  place_id: string;
  topic_id: string;
};

export type PlaceTopicsTable = TableDefinition<
  PlaceTopicsRow,
  PlaceTopicsRow,
  [
    {
      foreignKeyName: "place_topics_place_id_fkey";
      columns: ["place_id"];
      isOneToOne: false;
      referencedRelation: "places";
      referencedColumns: ["id"];
    },
    {
      foreignKeyName: "place_topics_topic_id_fkey";
      columns: ["topic_id"];
      isOneToOne: false;
      referencedRelation: "topics";
      referencedColumns: ["id"];
    },
  ]
>;
