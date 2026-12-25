const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(value: string | null | undefined): string | null {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return DATE_FORMATTER.format(date);
}

export function formatArticleMeta(
  publishedAt: string | null,
  readingMinutes: number | null,
): string {
  const date = formatDate(publishedAt);
  const readingTime = readingMinutes ? `${readingMinutes} min read` : null;

  return (
    [date, readingTime]
      .filter((part): part is string => Boolean(part))
      .join(" · ") || "Editorial story"
  );
}
