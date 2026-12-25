import { cacheLife, cacheTag } from "next/cache";
import { createSupabaseServerClient } from "../lib/supabase/server";

export type Topic = {
  slug: string;
  label: string;
  image: string;
};

export type TopicSlug = string;

export type SelectedTopic = TopicSlug | "all";

// Topics have no uploaded images yet, so every topic card uses the site hero.
const TOPIC_IMAGE = "/home/Hero.webp";

// Labels for the static places/stories sample data that is not connected to
// Supabase yet. Live topic lists (cards, filters, footer) come from getTopics().
const STATIC_CONTENT_TOPIC_LABELS: Record<string, string> = {
  nature: "Nature",
  history: "History",
  mythology: "Mythology",
  "poetry-literature": "Poetry & Literature",
  "culture-traditions": "Culture & Traditions",
  "notable-figures": "Notable Figures",
};

export async function getTopics(): Promise<Topic[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("topics");

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("topics")
    .select("slug, name")
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Failed to load topics from Supabase: ${error.message}`);
  }

  return (data ?? []).map((topic) => ({
    slug: topic.slug,
    label: topic.name,
    image: TOPIC_IMAGE,
  }));
}

export function getSelectedTopic(
  value: string | string[] | undefined,
  topics: readonly Topic[],
): SelectedTopic {
  const topic = Array.isArray(value) ? value[0] : value;

  if (typeof topic === "string" && topics.some((item) => item.slug === topic)) {
    return topic;
  }

  return "all";
}

export function getTopicLabel(slug: TopicSlug) {
  return STATIC_CONTENT_TOPIC_LABELS[slug] ?? slug;
}
