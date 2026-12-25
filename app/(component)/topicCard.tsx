import Image from "next/image";
import Link from "next/link";
import type { Topic } from "../data/topics";

type TopicCardProps = {
  topics: Topic[];
};

export default function TopicCard({ topics }: TopicCardProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {topics.map((topic) => (
        <Link
          key={topic.slug}
          href={`/places?topic=${topic.slug}`}
          className="topicCard overflow-hidden rounded-2xl border border-stone transition-shadow hover:shadow-md"
        >
          <Image
            src={topic.image}
            width={1000}
            height={700}
            alt={`${topic.label} in Iran`}
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="flex min-h-16 items-center p-4">
            <p className="font-display font-semibold text-head">{topic.label}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
