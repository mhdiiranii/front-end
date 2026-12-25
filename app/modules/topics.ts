import { cacheLife, cacheTag } from "next/cache";
import { createSupabaseServerClient } from "../lib/supabase/server";
import { mapImage } from "./media";
import type { SelectedTopic, Topic, TopicRef } from "./types";

export async function getTopics(): Promise<Topic[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("topics");

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("topics")
    .select(
      "slug, name, media!topics_cover_media_fk(storage_path, alt_text, caption, credit)",
    )
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Failed to load topics: ${error.message}`);
  }

  return (data ?? []).map((topic) => ({
    slug: topic.slug,
    label: topic.name,
    image: mapImage(topic.media, `${topic.name} in Iran`),
  }));
}

export function mapTopicRefs(
  topics: readonly { slug: string; name: string }[] | null | undefined,
): TopicRef[] {
  return [...(topics ?? [])]
    .map((topic) => ({ slug: topic.slug, label: topic.name }))
    .sort((first, second) => first.label.localeCompare(second.label));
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
