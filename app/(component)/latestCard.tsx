"use client";

import Image from "next/image";
import Link from "next/link";

const data = Array.from({ length: 3 });

export default function LatestCard() {
  return (
    <>
      {data.map((item, index) => (
        <div key={index} className="topicCard bg-inherit flex gap-2 py-2 border-b border-p">
          <Image src={"/home/Hero.webp"} width={1000} height={1000} alt="person" className="w-2/7 h-[15vh] " />
          <div className="p-2 flex flex-col w-full justify-between">
            <h4 className="head-4">topicx</h4>
            <h3 className="head-3"> onvan </h3>
            <div>
              <Link className="link p-0 font-bold text-head hover:border-b rounded-none w-auto" href={"#"}>
                Read Story
              </Link> 
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
