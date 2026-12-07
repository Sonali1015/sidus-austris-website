import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BrandPurposeSection } from "@/components/home/BrandPurposeSection";
import { CaseDesignSection } from "@/components/home/CaseDesignSection";
import { ClosingStatementSection } from "@/components/home/ClosingStatementSection";
import { HeroSection } from "@/components/home/HeroSection";
import { NewCollectionSection } from "@/components/home/NewCollectionSection";
import { NightGlowSection } from "@/components/home/NightGlowSection";
import { SixExpressionsSection } from "@/components/home/SixExpressionsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <BrandPurposeSection />
        <SixExpressionsSection />
        {/* <NewCollectionSection /> */}
        <NightGlowSection />
        <ClosingStatementSection />
        <CaseDesignSection />
        <TestimonialsSection />

      </main>
      <Footer />
    </div>
  );
}
