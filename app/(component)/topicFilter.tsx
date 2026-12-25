"use client";

import { TOPICS } from "../data/topics";
import type { SelectedTopic } from "../hooks/useTopicFilter";

type TopicFilterProps = {
  selectedTopic: SelectedTopic;
  onSelect: (topic: SelectedTopic) => void;
};

export default function TopicFilter({ selectedTopic, onSelect }: TopicFilterProps) {
  const buttonClass = (isActive: boolean) =>
    `rounded-full border px-4 py-2 font-sans text-sm transition-colors ${
      isActive
        ? "border-button bg-button text-white"
        : "border-[#E9E5DC] bg-white text-head hover:border-button"
    }`;

  return (
    <nav className="flex flex-wrap gap-2" aria-label="Filter by topic">
      <button
        aria-pressed={selectedTopic === "all"}
        className={buttonClass(selectedTopic === "all")}
        onClick={() => onSelect("all")}
        type="button"
      >
        All
      </button>
      {TOPICS.map((topic) => {
        const isActive = selectedTopic === topic.slug;

        return (
          <button
            key={topic.slug}
            aria-pressed={isActive}
            className={buttonClass(isActive)}
            onClick={() => onSelect(topic.slug)}
            type="button"
          >
            {topic.label}
          </button>
        );
      })}
    </nav>
  );
}
