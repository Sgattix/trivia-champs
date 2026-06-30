import Image from "next/image";
import Link from "next/link";

export default function Header({ className = "" }: { className?: string }) {
  return (
    <header
      className={`flex justify-between items-center px-8 py-4 bg-transparent ${className}`}
      role="banner"
    >
      <div className="flex items-center gap-2">
        <Image src="/file.svg" alt="TriviaChamps Logo" width={32} height={32} />
        <span className="text-white font-bold text-xl">TriviaChamps</span>
      </div>
      <nav
        className="hidden md:flex gap-8 items-center text-white font-medium"
        aria-label="Main navigation"
      >
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <Link href="/random-quiz" className="hover:underline">
          Random Quiz
        </Link>
        <Link
          href="/community"
          className="hover:underline flex items-center gap-1"
        >
          Community{" "}
          <span className="bg-green-500 text-xs px-2 py-0.5 rounded ml-1">
            BETA
          </span>
        </Link>
      </nav>
      <div className="flex gap-2">
        <button className="text-white px-4 py-1 rounded hover:bg-white/10 transition">
          Login
        </button>
        <button className="bg-white text-[#a80077] font-semibold px-4 py-1 rounded hover:bg-gray-100 transition">
          Sign Up
        </button>
      </div>
    </header>
  );
}
