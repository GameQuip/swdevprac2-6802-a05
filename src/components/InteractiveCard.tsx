"use client";

import React from "react";

interface InteractiveCardProps {
  children: React.ReactNode;
  contentName: string;
}

export default function InteractiveCard({
  children,
  contentName,
}: InteractiveCardProps) {
  function onCardSelected() {
    alert("You Select " + contentName);
  }

  function onCardMouseAction(event: React.SyntheticEvent) {
    if (event.type == "mouseover") {
      event.currentTarget.classList.remove("shadow-lg");
      event.currentTarget.classList.remove("bg-white");
      event.currentTarget.classList.add("shadow-2xl");
      event.currentTarget.classList.add("bg-neutral-200");
      event.currentTarget.classList.add("-translate-y-2");
    } else {
      event.currentTarget.classList.remove("shadow-2xl");
      event.currentTarget.classList.remove("bg-neutral-200");
      event.currentTarget.classList.remove("-translate-y-2");
      event.currentTarget.classList.add("shadow-lg");
      event.currentTarget.classList.add("bg-white");
    }
  }

  return (
    <div
      className="max-w-sm overflow-hidden shadow-lg rounded-lg bg-white transition-all duration-300 cursor-pointer"
      onClick={() => onCardSelected()}
      onMouseOver={(e) => onCardMouseAction(e)}
      onMouseOut={(e) => onCardMouseAction(e)}
    >
      {children}
    </div>
  );
}
