"use client";

import Image from "next/image";
import Link from "next/link";
import Logo from "./logo";

const Header = () => {
  return (
    <header className="flex w-full justify-between bg-inherit px-[5%] border-b border-[#E9E5DC] mx-auto container ">
      <Logo className={'w-full flex gap-2 items-center py-2'}/>
      <div className="w-full flex items-center py-2 ">
        <Link className="link-nav" href={"/"}>
          {" "}
          Home{" "}
        </Link>
        <Link className="link-nav" href={"/places"}>
          {" "}
          Explore Places
        </Link>
        <Link className="link-nav" href={"/blogs"}>
          {" "}
          Blog{" "}
        </Link>
        <Link className="link-nav" href={"/about"}>
          {" "}
          About{" "}
        </Link>
      </div>
    </header>
  );
};

export default Header;
