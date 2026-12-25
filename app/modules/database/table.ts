/**
 * Shape of one Supabase table definition.
 *
 * `Update` is always a partial of `Row`; `Insert` is built per table with
 * `OptionalColumns` so required and defaulted columns stay explicit.
 */
export type OptionalColumns<
  Row extends Record<string, unknown>,
  Keys extends keyof Row,
> = Omit<Row, Keys> & Partial<Pick<Row, Keys>>;

export type TableDefinition<
  Row extends Record<string, unknown>,
  Insert extends Record<string, unknown>,
  Relationships,
> = {
  Row: Row;
  Insert: Insert;
  Update: Partial<Row>;
  Relationships: Relationships;
};
