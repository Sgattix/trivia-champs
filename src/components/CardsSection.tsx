import Card from "./Card";
import { cards } from "./cardsData";
import Link from "next/link";

export default function CardsSection() {
  return (
    <section
      className="flex justify-center mt-[-60px] z-10 relative"
      aria-label="Quiz options"
    >
      <div className="bg-white dark:bg-[#1a1a1a] rounded-lg shadow-lg flex flex-col items-center md:grid grid-cols-3 gap-0 md:gap-0 overflow-hidden w-[90%]">
        {cards.map((card, idx) => (
          <Link
            href={card.href || "#"}
            key={card.title}
            aria-label={card.title}
            tabIndex={0}
            className="focus:outline-none focus:ring-2 focus:ring-yellow-400 group h-full w-full"
            style={{ animation: `fadeInUp 0.5s ${0.1 * idx + 0.2}s both` }}
          >
            <Card {...card} />
          </Link>
        ))}
      </div>
      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
