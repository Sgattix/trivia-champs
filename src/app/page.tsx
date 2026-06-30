"use client";

import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import CardsSection from "../components/CardsSection";
import Footer from "../components/Footer";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>TriviaChamps - Test your knowledge, compete, have fun!</title>
        <meta
          name="description"
          content="TriviaChamps is a community made platform to have fun while enlarging your knowledge."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="TriviaChamps" />
        <meta
          property="og:description"
          content="Test your knowledge, compete, have fun!"
        />
        <meta property="og:type" content="website" />
      </Head>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#a80077] to-[#66ff00] via-[#f9006c] via-60%">
        <Header />
        <main className="flex-1 flex flex-col">
          <HeroSection />
          <CardsSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
