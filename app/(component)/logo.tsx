"use client"

import Image from "next/image";
import { ComponentProps } from "react";

const Logo = ({...props}:ComponentProps<"div">) => {
  return (
    <div className="" {...props}>
      <Image src="/logo.png" width={50} height={50} alt="logo" className="cursor-pointer" />
      <h1 className="head-2">Roam Iran</h1>
    </div>
  );
};

export default Logo;
