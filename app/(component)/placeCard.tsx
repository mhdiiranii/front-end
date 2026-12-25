"use client";

import Image from "next/image";
import TopicTag from "./topicTag";

const data = Array.from({ length: 3 });

export default function PlaceCard() {
  return (
    <>
      {data.map((item, index) => (
        <div key={index} className="topicCard">
          <Image src={"/home/Hero.webp"} width={1000} height={1000} alt="person" className="w-full h-[30vh]" />
          <div className="p-4 flex flex-col gap-4">
            <h3 className= 'head-3'> Name city </h3>
            <p className="paragraph">Location</p>
            <div className="flex items-center flex-wrap">
              <TopicTag />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
