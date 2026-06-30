import Button from "./Button";

export default function HeroSection() {
  return (
    <section
      className="flex flex-col md:flex-row items-center justify-between px-8 md:px-24 py-12 gap-8 flex-1"
      aria-label="Hero"
    >
      <div className="flex-1 flex flex-col gap-6 max-w-xl animate-fadeInUp">
        <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
          Test your knowledge,
          <br />
          compete, have fun!
        </h1>
        <p className="text-white/90 text-lg">
          TriviaChamps is a community made platform to have fun while enlarging
          your knowledge.
        </p>
        <Button>▶ PLAY NOW</Button>
      </div>
      <div
        className="flex-1 flex justify-end items-center animate-fadeInUp"
        style={{ animationDelay: "0.3s" }}
      >
        {/* Trophy Illustration */}
        <svg
          width="320"
          height="240"
          viewBox="0 0 220 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="60" y="40" width="100" height="80" rx="20" fill="#ffde2b" />
          <text
            x="110"
            y="100"
            textAnchor="middle"
            fontSize="64"
            fontWeight="bold"
            fill="#a80077"
          >
            1
          </text>
          <rect
            x="30"
            y="60"
            width="40"
            height="60"
            rx="10"
            fill="#ffde2b"
            opacity="0.7"
          />
          <rect
            x="150"
            y="60"
            width="40"
            height="60"
            rx="10"
            fill="#ffde2b"
            opacity="0.7"
          />
        </svg>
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
        .animate-fadeInUp {
          animation: fadeInUp 0.7s both;
        }
      `}</style>
    </section>
  );
}
