import type { SelectedTopic, TopicSlug } from "./topics";

export type PlaceCardData = {
  slug: string;
  name: string;
  location: string;
  summary: string;
  image: string;
  topics: TopicSlug[];
  isFeatured: boolean;
};

export const PLACES: PlaceCardData[] = [
  {
    slug: "shiraz",
    name: "Shiraz",
    location: "Fars, Iran",
    summary: "A city of gardens, poetry and Persian heritage.",
    image: "/home/Hero.webp",
    topics: ["poetry-literature", "history", "culture-traditions"],
    isFeatured: true,
  },
  {
    slug: "mount-damavand",
    name: "Mount Damavand",
    location: "Mazandaran, Iran",
    summary: "A striking peak shaped by landscape and legend.",
    image: "/home/Hero.webp",
    topics: ["nature", "mythology"],
    isFeatured: true,
  },
  {
    slug: "masuleh",
    name: "Masuleh",
    location: "Gilan, Iran",
    summary: "A hillside village with stepped streets and mountain views.",
    image: "/home/Hero.webp",
    topics: ["nature", "culture-traditions"],
    isFeatured: true,
  },
  {
    slug: "tus",
    name: "Tus",
    location: "Razavi Khorasan, Iran",
    summary: "Explore the home of Ferdowsi’s literary legacy.",
    image: "/home/Hero.webp",
    topics: ["history", "poetry-literature", "notable-figures"],
    isFeatured: false,
  },
  {
    slug: "persepolis",
    name: "Persepolis",
    location: "Fars, Iran",
    summary: "Ancient ceremonial ruins set amid the plains of Fars.",
    image: "/home/Hero.webp",
    topics: ["history", "culture-traditions"],
    isFeatured: false,
  },
  {
    slug: "yazd",
    name: "Yazd",
    location: "Yazd, Iran",
    summary: "An adobe city known for windcatchers and winding lanes.",
    image: "/home/Hero.webp",
    topics: ["history", "culture-traditions"],
    isFeatured: false,
  },
  {
    slug: "kashan",
    name: "Kashan",
    location: "Isfahan, Iran",
    summary: "Discover gardens and historic houses in central Iran.",
    image: "/home/Hero.webp",
    topics: ["nature", "history", "culture-traditions"],
    isFeatured: false,
  },
  {
    slug: "hamedan",
    name: "Hamedan",
    location: "Hamedan, Iran",
    summary: "A historic city linked to notable figures of Persian learning.",
    image: "/home/Hero.webp",
    topics: ["history", "notable-figures"],
    isFeatured: false,
  },
  {
    slug: "abyaneh",
    name: "Abyaneh",
    location: "Isfahan, Iran",
    summary: "A mountain village with distinctive earthen architecture.",
    image: "/home/Hero.webp",
    topics: ["nature", "history", "culture-traditions"],
    isFeatured: false,
  },
];

export const FEATURED_PLACES = PLACES.filter((place) => place.isFeatured);

export function getPlaceBySlug(slug: string) {
  return PLACES.find((place) => place.slug === slug);
}

export function getPlacesByTopic(topic: SelectedTopic) {
  if (topic === "all") {
    return PLACES;
  }

  return PLACES.filter((place) => place.topics.includes(topic));
}
