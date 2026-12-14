import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { NewCollectionSection } from "@/components/home/NewCollectionSection";
import { AccessoriesCatalog } from "@/components/accessories/AccessoriesCatalog";
import { Container } from "@/components/ui/Container";
import { ACCESSORIES } from "@/data/accessories";

export const metadata: Metadata = {
  title: "Accessories | Sidus Austris",
  description:
    "Discover accessories designed to complement Sidus Austris timepieces.",
};

export default function AccessoriesPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <Navbar />

      <main className="flex-1">
        <section
          aria-labelledby="accessories-heading"
          className="relative min-h-[440px] overflow-hidden bg-[#080A0D] sm:min-h-[500px] lg:min-h-[420px]"
        >
          <Image
            src="/images/accessories/stainless-steel-watch-band.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/20"
          />
          <Container className="relative z-10 flex min-h-[440px] flex-col justify-end pb-16 pt-24 sm:min-h-[500px] lg:min-h-[620px] lg:pb-24">
            <h1
              id="accessories-heading"
              className="max-w-[760px] font-serif text-[44px] font-medium uppercase leading-[1.05] tracking-[0.04em] text-white sm:text-[54px] lg:text-[68px]"
            >
              Shop Accessories
            </h1>
            <p className="mt-5 max-w-[500px] font-sans text-[14px] font-light leading-[1.8] text-white/75 sm:text-[16px]">
              Explore considered finishing touches for your timepiece and every
              journey ahead.
            </p>
          </Container>
        </section>

        <AccessoriesCatalog accessories={ACCESSORIES} />

        <section
          aria-labelledby="accessories-vision-heading"
          className="bg-black py-24 lg:py-32"
        >
          <Container>
            <h2
              id="accessories-vision-heading"
              className="mx-auto max-w-[920px] text-center font-serif text-[30px] font-semibold uppercase leading-[1.25] tracking-[0.02em] text-white sm:text-[36px] lg:text-[40px]"
            >
              Thoughtful accessories bring a considered finish to your
              timepiece, wherever the day takes you.
            </h2>
          </Container>
        </section>

        <NewCollectionSection productLinks />
      </main>

      <Footer />
    </div>
  );
}
