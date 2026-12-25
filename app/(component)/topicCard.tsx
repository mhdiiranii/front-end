"use client";

import Image from "next/image";

const data = Array.from({length:6})
export default function TopicCard() {
  return (
    <div className="flex gap-2 justify-between" >
      {
        data.map((item,index)=>(
          <div key={index} className="topicCard" >
            <Image src={'/home/Hero.webp'} width={1000} height={1000} alt="person" className="w-full h-[20vh]"/>
            <div className="flex justify-start items-center p-4">
              <p>
                {index}
              </p>
            </div>
          </div>
        ))
      }
    </div>
  );
}
