"use client";

import Image from "next/image";

const data = Array.from({ length: 2 });

export default function BlogCard() {
  return (
    <>
      {data.map((item, index) => (
        <div key={index} className="topicCard">
          <Image src={"/home/Hero.webp"} width={1000} height={1000} alt="person" className="w-full h-[40  vh]" />
          <div className="p-4 flex flex-col gap-2">
            <p className="paragraph font-bold">topic</p>
            <h3 className="head-3"> onvan </h3>
            <p className="paragraph">
              tozih kutah
            </p>
            <div className="flex ">
              tarikh
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
