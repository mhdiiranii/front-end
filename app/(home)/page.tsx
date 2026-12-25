import TopicCard from "../(component)/topicCard";
import Link from "next/link";
import PlaceCard, { type PlaceCardData } from "../(component)/placeCard";
import BlogCard from "../(component)/blogCard";
import LatestCard from "../(component)/latestCard";
import { BLOGS } from "../data/blogs";

const featuredPlaces: PlaceCardData[] = [
  {
    slug: "shiraz",
    name: "Shiraz",
    location: "Fars, Iran",
    summary: "A city of gardens, poetry and Persian heritage.",
    image: "/home/Hero.webp",
    topics: ["poetry-literature", "history", "culture-traditions"],
  },
  {
    slug: "mount-damavand",
    name: "Mount Damavand",
    location: "Mazandaran, Iran",
    summary: "A striking peak shaped by landscape and legend.",
    image: "/home/Hero.webp",
    topics: ["nature", "mythology"],
  },
  {
    slug: "masuleh",
    name: "Masuleh",
    location: "Gilan, Iran",
    summary: "A hillside village with stepped streets and mountain views.",
    image: "/home/Hero.webp",
    topics: ["nature", "culture-traditions"],
  },
];

const featuredStories = BLOGS.filter((story) => story.isFeatured);

export default function Home() {
  return (
    <div className="container mx-auto flex flex-col  gap-14">
      <div className="w-full flex flex-col  h-screen">
        <div className="h-[90vh] relative">
          <div className="bg-[url(/home/Hero.webp)] bg-cover bg-center h-full rounded-2xl"></div>
          <div className="absolute top-0 w-full h-full  bg-linear-to-r rounded-2xl from-[rgba(0,0,0,0.6)] from-15% via-[rgba(0,0,0,0.4)] via-70% to-[rgba(0,0,0,0.1)]"></div>
          <div className="absolute left-16 top-1/4 pl-4 w-2/5">
            <div className="flex flex-col gap-4 ">
              <h2 className="head-1">Discover Iran Through Its Places and Stories</h2>
              <p className="paragraph text-white w-3/4">Explore the landscapes, history, myths, literature, and people that shape Iran.</p>
              <div className="flex ">
                <button className="button text-white w-auto">Read The Stroy</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col w-full gap-6 ">
        <div className="flex justify-between items-center">
          <h2 className="head-2">Explore by Interest</h2>
          <p className="paragraph ">Choose a topic to explore</p>
        </div>
        <TopicCard />
      </div>
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <h2 className="head-2">Featured Places</h2>
          <Link href="/places" className="link">
            View All Places
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPlaces.map((place) => (
            <PlaceCard key={place.slug} place={place} />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <h2 className="head-2">Featured Stories</h2>
          <Link href="/blogs" className="link">
            View All Stories
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredStories.map((story) => (
            <BlogCard key={story.slug} post={story} />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <h2 className="head-2">Featured Stories</h2>
          <Link href={"#"} className="link">
            View All Stories{" "}
          </Link>
        </div>
        <div className="flex flex-col gap-2">
          <LatestCard />
        </div>
      </div>
      <div className="w-full flex flex-col gap-4 p-8 bg-head">
        <h3 className="head-3 text-white">About Roam Iran</h3>
        <p className="paragraph text-white">A travel journal connecting Iran’s places with its stories</p>
        <div>
          <Link className="link p-0 text-white hover:border-b rounded-none" href={"#"}>
            Discover our story →
          </Link>
        </div>
      </div>
    </div>
  );
}
