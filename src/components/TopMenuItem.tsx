import React from "react";
import Link from "next/link";

export default function TopMenu({
  title,
  pageRef,
}: {
  title: string;
  pageRef: string;
}) {
  return (
    <Link className="" href={pageRef}>
      {title}
    </Link>
  );
}
