import type { SelectedTopic, TopicSlug } from "./topics";

export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  topics: TopicSlug[];
  publishedAt: string;
  readingMinutes: number;
  isFeatured: boolean;
};

export const BLOGS: BlogPost[] = [
  {
    slug: "shiraz-the-city-of-poets",
    title: "Shiraz — The City of Poets",
    summary:
      "Follow the garden paths, poetry and historic spaces that give Shiraz its enduring character.",
    image: "/home/Hero.webp",
    topics: ["poetry-literature", "history", "culture-traditions"],
    publishedAt: "2025-05-18",
    readingMinutes: 8,
    isFeatured: true,
  },
  {
    slug: "in-the-footsteps-of-ferdowsi",
    title: "In the Footsteps of Ferdowsi",
    summary:
      "Discover the literary legacy of Ferdowsi and the world of the Shahnameh.",
    image: "/home/Hero.webp",
    topics: ["poetry-literature", "notable-figures"],
    publishedAt: "2025-05-12",
    readingMinutes: 8,
    isFeatured: true,
  },
  {
    slug: "mount-damavand-between-nature-and-myth",
    title: "Mount Damavand — Between Nature and Myth",
    summary:
      "A striking peak where mountain landscapes meet the stories of Persian mythology.",
    image: "/home/Hero.webp",
    topics: ["nature", "mythology"],
    publishedAt: "2025-05-06",
    readingMinutes: 7,
    isFeatured: false,
  },
  {
    slug: "the-legend-of-zahhak",
    title: "The Legend of Zahhak",
    summary:
      "Explore one of the most memorable figures in the epic traditions of the Shahnameh.",
    image: "/home/Hero.webp",
    topics: ["mythology", "poetry-literature"],
    publishedAt: "2025-04-29",
    readingMinutes: 6,
    isFeatured: true,
  },
  {
    slug: "the-gardens-of-shiraz",
    title: "The Gardens of Shiraz",
    summary:
      "A walk through the water, shade and architecture of Persian garden design.",
    image: "/home/Hero.webp",
    topics: ["nature", "culture-traditions"],
    publishedAt: "2025-04-23",
    readingMinutes: 6,
    isFeatured: false,
  },
  {
    slug: "the-columns-of-persepolis",
    title: "The Columns of Persepolis",
    summary:
      "Look closely at the stone structures and ceremonial spaces of ancient Persepolis.",
    image: "/home/Hero.webp",
    topics: ["history", "culture-traditions"],
    publishedAt: "2025-04-17",
    readingMinutes: 9,
    isFeatured: false,
  },
  {
    slug: "a-journey-through-masuleh",
    title: "A Journey Through Masuleh",
    summary:
      "Discover the hillside village’s stepped streets, mountain views and local life.",
    image: "/home/Hero.webp",
    topics: ["nature", "culture-traditions"],
    publishedAt: "2025-04-10",
    readingMinutes: 5,
    isFeatured: false,
  },
  {
    slug: "the-windcatchers-of-yazd",
    title: "The Windcatchers of Yazd",
    summary:
      "Explore the architectural forms that shape the skyline of the historic desert city.",
    image: "/home/Hero.webp",
    topics: ["history", "culture-traditions"],
    publishedAt: "2025-04-02",
    readingMinutes: 6,
    isFeatured: false,
  },
  {
    slug: "the-poetry-of-hafez",
    title: "The Poetry of Hafez",
    summary:
      "Consider the lasting presence of Hafez in the literary life of Shiraz.",
    image: "/home/Hero.webp",
    topics: ["poetry-literature", "notable-figures"],
    publishedAt: "2025-03-26",
    readingMinutes: 7,
    isFeatured: false,
  },
  {
    slug: "ferdowsi-and-the-shahnameh",
    title: "Ferdowsi and the Shahnameh",
    summary:
      "Meet the poet behind an epic that continues to shape Persian cultural memory.",
    image: "/home/Hero.webp",
    topics: ["poetry-literature", "mythology", "notable-figures"],
    publishedAt: "2025-03-18",
    readingMinutes: 8,
    isFeatured: false,
  },
];

export const FEATURED_STORY = BLOGS.find((post) => post.isFeatured) ?? BLOGS[0];

export const LATEST_STORIES = BLOGS.filter((post) => !post.isFeatured).slice(0, 3);

export function getBlogBySlug(slug: string) {
  return BLOGS.find((post) => post.slug === slug);
}

export function getStoriesByTopic(topic: SelectedTopic) {
  return BLOGS.filter(
    (post) =>
      post.slug !== FEATURED_STORY.slug &&
      (topic === "all" || post.topics.includes(topic)),
  );
}

export function formatPublishedDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}
