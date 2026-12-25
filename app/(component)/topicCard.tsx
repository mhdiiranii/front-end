import Image from "next/image";
import Link from "next/link";
import { TOPICS } from "../data/topics";

export default function TopicCard() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {TOPICS.map((topic) => (
        <Link
          key={topic.slug}
          href={`/places?topic=${topic.slug}`}
          className="topicCard overflow-hidden rounded-2xl border border-[#E9E5DC] transition-shadow hover:shadow-md"
        >
          <Image
            src="/home/Hero.webp"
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
