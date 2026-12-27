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
