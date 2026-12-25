import type { OptionalColumns, TableDefinition } from "../table";

export type MediaRow = {
  alt_text: string | null;
  caption: string | null;
  credit: string | null;
  id: string;
  storage_path: string;
};

export type MediaTable = TableDefinition<
  MediaRow,
  OptionalColumns<MediaRow, "alt_text" | "caption" | "credit" | "id">,
  []
>;
