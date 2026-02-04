import Navbar from "@/components/navbar";
import PortfolioList from "@/components/portfolio-list";
import AboutSection from "@/components/sections/about-section";
import HeroSection from "@/components/sections/hero-section";
import { PortfolioProvider } from "@/context/PortfolioContext";
import Image from "next/image";
import { getInitialData } from "@/lib/supabase-queries";

export default async function Home() {
  const data = await getInitialData();
  return (
    <div
      id="main"
      className="flex relative min-w-screen overflow-hidden lg:py-6 lg:px-16 px-6 py-4 min-h-screen items-center justify-center"
    >
      <Image
        src="/hero-bg-pattern.svg"
        alt="hero-bg-pattern"
        width={1440}
        height={675}
        className="absolute top-0 left-[calc(50%+40px)] -translate-x-1/2 scale-110 origin-top-right hidden lg:inline"
      />
      <Image
        src="/hero-bg-pattern.svg"
        alt="hero-bg-pattern-mobile"
        width={610.13}
        height={610.13}
        className="absolute top-0 left-[calc(50%+40px)] -translate-x-1/2 scale-150 inline md:scale-200 lg:hidden origin-top "
      />
      <main className="flex max-w-360  min-h-screen w-full flex-col items-center justify-between  sm:items-start">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <PortfolioProvider value={data}>
          <PortfolioList />
        </PortfolioProvider>
      </main>
    </div>
  );
}
