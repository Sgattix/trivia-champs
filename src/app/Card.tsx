import Image from "next/image";
import React from "react";

interface CardProps {
  icon: string;
  alt: string;
  title: string;
  description: string;
  bg?: string;
  textColor?: string;
  border?: string;
}

export default function Card({
  icon,
  alt,
  title,
  description,
  bg = "bg-white",
  textColor = "text-gray-600",
  border = "",
}: CardProps) {
  return (
    <div
      className={`flex-1 p-8 flex flex-col items-center justify-center ${bg} ${textColor} ${border}`.trim()}
    >
      <Image src={icon} alt={alt} width={48} height={48} />
      <h3 className="font-bold text-lg mt-4 mb-2 text-inherit">{title}</h3>
      <p className="mb-2 text-inherit">{description}</p>
    </div>
  );
}
