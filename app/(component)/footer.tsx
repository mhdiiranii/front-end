import Link from "next/link";
import Logo from "./logo";
import { TOPICS } from "../data/topics";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/places", label: "Explore Places" },
  { href: "/blogs", label: "Blog" },
  { href: "/about", label: "About" },
];

export default function Footer() {
  return (
    <footer className="container mx-auto w-full px-4 pb-8" aria-label="Site footer">
      <div className="grid gap-10 border-b border-[#E9E5DC] py-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr]">
        <div>
          <Logo className="mb-3 inline-flex items-center gap-2" />
          <p className="paragraph mb-2 font-semibold text-head">
            Where Places Tell Stories
          </p>
          <p className="paragraph max-w-sm">
            A travel magazine exploring Iran through its places, people and
            stories.
          </p>
        </div>

        <nav aria-label="Explore Roam Iran">
          <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wide text-head">
            Explore
          </h2>
          <ul className="flex flex-col items-start gap-3">
            {exploreLinks.map((item) => (
              <li key={item.href}>
                <Link
                  className="font-sans text-p underline-offset-4 transition-colors hover:text-head hover:underline"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Explore topics">
          <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wide text-head">
            Topics
          </h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {TOPICS.map((topic) => (
              <li key={topic.slug}>
                <Link
                  className="font-sans text-p underline-offset-4 transition-colors hover:text-head hover:underline"
                  href={`/places?topic=${topic.slug}`}
                >
                  {topic.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="flex flex-col gap-2 pt-5 text-sm text-p sm:flex-row sm:items-center sm:justify-between">
        <p>© Roam Iran</p>
        <p>Made for curious journeys through Iran.</p>
      </div>
    </footer>
  );
}
