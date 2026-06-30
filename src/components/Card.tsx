import React, { ReactElement } from "react";

export interface CardProps {
  icon: ReactElement;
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
  bg = "bg-white dark:bg-[#1a1a1a]",
  textColor = "text-gray-600 dark:text-gray-200",
  border = "",
}: CardProps) {
  return (
    <div
      className={`flex-1 p-8 flex flex-col items-center justify-center cursor-pointer ${bg} ${textColor} ${border} group-hover:shadow-xl h-full`.trim()}
      tabIndex={0}
      role="button"
      aria-label={title}
    >
      <span aria-hidden="true">{icon}</span>
      <h3 className="font-bold text-lg mt-4 mb-2 text-inherit">{title}</h3>
      <p className="mb-2 text-inherit">{description}</p>
    </div>
  );
}
