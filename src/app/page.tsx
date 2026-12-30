import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ProgramExplorer } from "@/components/sections/ProgramExplorer";
import { WhyUs } from "@/components/sections/WhyUs";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { LeadBanner } from "@/components/sections/LeadBanner";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Header />
      <main className="flex-1">
        <Hero />
        <ProgramExplorer />
        <WhyUs />
        <Pricing />
        <Faq />
        <LeadBanner />
      </main>
      <Footer />
    </div>
  );
}
