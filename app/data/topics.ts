export const TOPICS = [
  { slug: "nature", label: "Nature" },
  { slug: "history", label: "History" },
  { slug: "mythology", label: "Mythology" },
  { slug: "poetry-literature", label: "Poetry & Literature" },
  { slug: "culture-traditions", label: "Culture & Traditions" },
  { slug: "notable-figures", label: "Notable Figures" },
] as const;

export type TopicSlug = (typeof TOPICS)[number]["slug"];

export function isTopicSlug(value: string | null): value is TopicSlug {
  return TOPICS.some((topic) => topic.slug === value);
}

export function getTopicLabel(slug: TopicSlug) {
  return TOPICS.find((topic) => topic.slug === slug)?.label ?? slug;
}
