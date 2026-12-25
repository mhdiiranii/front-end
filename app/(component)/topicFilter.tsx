"use client";

import { useRouter } from "next/navigation";
import type { SelectedTopic, Topic } from "../modules/types";

type TopicFilterProps = {
  topics: Topic[];
  selectedTopic: SelectedTopic;
  basePath: string;
};

export default function TopicFilter({
  topics,
  selectedTopic,
  basePath,
}: TopicFilterProps) {
  const router = useRouter();

  const buttonClass = (isActive: boolean) =>
    `rounded-full border px-4 py-2 font-sans text-sm transition-colors ${
      isActive
        ? "border-button bg-button text-white"
        : "border-stone bg-white text-head hover:border-button"
    }`;

  const selectTopic = (topic: SelectedTopic) => {
    if (topic === selectedTopic) {
      return;
    }

    const nextUrl = topic === "all" ? basePath : `${basePath}?topic=${topic}`;
    router.replace(nextUrl, { scroll: false });
  };

  return (
    <nav className="flex flex-wrap gap-2" aria-label="Filter by topic">
      <button
        aria-pressed={selectedTopic === "all"}
        className={buttonClass(selectedTopic === "all")}
        onClick={() => selectTopic("all")}
        type="button"
      >
        All
      </button>
      {topics.map((topic) => {
        const isActive = selectedTopic === topic.slug;

        return (
          <button
            key={topic.slug}
            aria-pressed={isActive}
            className={buttonClass(isActive)}
            onClick={() => selectTopic(topic.slug)}
            type="button"
          >
            {topic.label}
          </button>
        );
      })}
    </nav>
  );
}
