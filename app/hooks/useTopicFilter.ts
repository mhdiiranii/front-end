"use client";

import { useEffect, useState } from "react";
import { isTopicSlug, type TopicSlug } from "../data/topics";

export type SelectedTopic = TopicSlug | "all";

export function useTopicFilter() {
  const [selectedTopic, setSelectedTopic] = useState<SelectedTopic>("all");

  useEffect(() => {
    const syncTopicFromUrl = () => {
      const topicFromUrl = new URLSearchParams(window.location.search).get("topic");
      setSelectedTopic(isTopicSlug(topicFromUrl) ? topicFromUrl : "all");
    };

    syncTopicFromUrl();
    window.addEventListener("popstate", syncTopicFromUrl);

    return () => window.removeEventListener("popstate", syncTopicFromUrl);
  }, []);

  const selectTopic = (topicSlug: SelectedTopic) => {
    setSelectedTopic(topicSlug);

    const nextUrl = new URL(window.location.href);
    if (topicSlug === "all") {
      nextUrl.searchParams.delete("topic");
    } else {
      nextUrl.searchParams.set("topic", topicSlug);
    }

    window.history.pushState(
      null,
      "",
      `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`,
    );
  };

  return { selectedTopic, selectTopic };
}
