import React from "react";
import Image from "next/image";
import Link from "next/link";
import TopMenuItem from "./TopMenuItem";

export default function TopMenu() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-slate-50/60 shadow-sm backdrop-blur-md border-b border-slate-200">
      <div className="flex h-16 flex-row-reverse items-center px-4">
        {/* <Link
          href="/"
          className="flex items-center hover:opacity-80 transition-opacity"
        >  
        </Link> */}
        <Image
          src={"/img/logo.png"}
          className="flex flex-shrink-0 items-center h-12.5 w-auto object-contain border-l border-slate-200"
          alt="logo"
          width={0}
          height={0}
          sizes="100vh"
        />
        <div className="flex flex-row-reverse items-center gap-6 px-4 border-l border-slate-200">
          <TopMenuItem title="Booking" pageRef="booking" />
          {/* <TopMenuItem title="About" pageRef="about" /> */}
        </div>
      </div>
    </nav>
  );
}
