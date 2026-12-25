import type { OptionalColumns, TableDefinition } from "../table";

export type ProvincesRow = {
  capital: string;
  id: string;
  name: string;
  name_fa: string;
  slug: string;
};

export type ProvincesTable = TableDefinition<
  ProvincesRow,
  OptionalColumns<ProvincesRow, "id">,
  []
>;
