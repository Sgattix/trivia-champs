
import { FiAward, FiUsers, FiCalendar } from "react-icons/fi";
import { ReactElement } from "react";

export interface CardData {
  icon: ReactElement;
  alt: string;
  title: string;
  description: string;
  bg?: string;
  textColor?: string;
  border?: string;
  href?: string;
}

export const cards: CardData[] = [
  {
    icon: <FiCalendar size={48} aria-label="Daily Quiz icon" />,
    alt: "Daily Quiz",
    title: "Daily Quiz",
    description: "Start now →",
    border: "border-b md:border-b-0 md:border-r border-gray-200",
    href: "/daily-quiz",
  },
  {
    icon: <FiAward size={48} aria-label="Random Quiz icon" />,
    alt: "Random Quiz",
    title: "Random Quiz",
    description: "Start now →",
    bg: "bg-[#f9006c]",
    textColor: "text-white",
    href: "/random-quiz",
  },
  {
    icon: <FiUsers size={48} aria-label="Community icon" />,
    alt: "Community",
    title: "Community",
    description: "Check it out →",
    border: "border-t md:border-t-0 md:border-l border-gray-200",
    href: "/community",
  },
];
