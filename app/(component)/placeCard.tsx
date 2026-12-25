import Image from "next/image";
import Link from "next/link";
import type { PlaceCardData } from "../modules/types";
import TopicTag from "./topicTag";

export default function PlaceCard({ place }: { place: PlaceCardData }) {
  return (
    <article className="topicCard h-full overflow-hidden rounded-2xl border border-stone shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/places/${place.slug}`} className="block">
        <Image
          src={place.image.src}
          width={1000}
          height={750}
          alt={place.image.alt}
          className="aspect-[4/3] w-full object-cover"
        />
        <div className="flex flex-col gap-2 p-5">
          <h2 className="head-3">{place.name}</h2>
          <p className="paragraph text-sm">{place.location}</p>
          <p className="paragraph">{place.summary}</p>
        </div>
      </Link>

      {place.topics.length > 0 && (
        <ul className="flex flex-wrap gap-2 px-5 pb-5" aria-label="Topics">
          {place.topics.map((topic) => (
            <li key={topic.slug}>
              <TopicTag label={topic.label} />
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
