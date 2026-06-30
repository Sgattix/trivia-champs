import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="bg-[#2d0036] text-white mt-16 py-8 px-8 flex flex-col md:flex-row items-center md:items-start justify-between gap-8"
      role="contentinfo"
    >
      <div className="flex flex-col gap-2 max-w-xs">
        <div className="flex items-center gap-2">
          <Image
            src="/file.svg"
            alt="TriviaChamps Logo"
            width={28}
            height={28}
          />
          <span className="font-bold text-lg">TriviaChamps</span>
        </div>
        <p className="text-sm text-white/80">
          TriviaChamps is a community made platform to have fun while enlarging
          your knowledge.
        </p>
        <span className="text-xs text-white/40 mt-2">
          © 2025 - TriviaChamps. All Rights Reserved
        </span>
      </div>
      <div className="flex flex-col gap-2 text-right text-sm">
        <div className="flex gap-4 mb-2">
          <Link href="/random-quiz" className="hover:underline">
            Random Quiz
          </Link>
          <Link href="/community" className="hover:underline">
            Community
          </Link>
          <Link href="/" className="hover:underline">
            Home
          </Link>
        </div>
        <div className="flex gap-4 text-xs text-white/60">
          <Link href="/terms" className="hover:underline">
            Terms
          </Link>
          <Link href="/privacy" className="hover:underline">
            Privacy
          </Link>
          <Link href="/sitemap" className="hover:underline">
            Site Map
          </Link>
        </div>
      </div>
    </footer>
  );
}
