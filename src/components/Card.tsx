import Image from "next/image";
import InteractiveCard from "./InteractiveCard";

interface CardProps {
  venueName: string;
  imgSrc: string;
}

export default function Card({ venueName, imgSrc }: CardProps) {
  return (
    <InteractiveCard contentName={venueName}>
      <img
        src={imgSrc}
        alt={venueName}
        className={"relative h-50 w-full object-cover"}
      />
      <div className="m-2 p-4">
        <h3 className="mb-3 text-xl font-bold text-blue-600">{venueName}</h3>
        {/* <p className="px-2 mb-2 text-base leading-relaxed text-gray-600">
          A stunning {venueName} where love blossoms and unforgettable memories
          are made.
        </p> */}
        <div className="mb-2 border-t border-gray-100"></div>
      </div>
    </InteractiveCard>
  );
}
