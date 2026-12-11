import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Our Story | Sidus Austris",
  description:
    "Discover the story, craftsmanship, and Australian-inspired vision behind Sidus Austris timepieces.",
};

export default function AboutPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero Banner */}
        <section
          aria-label="Our Story Hero"
          className="relative h-[360px] w-full overflow-hidden bg-[#080A0D] sm:h-[420px] lg:h-[520px]"
        >
          <Image
            src="/images/about/our-story-hero.jpg"
            alt="Close-up of a Sidus Austris watch case and engraved compass crown"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"
          />
          <Container className="relative z-10 flex h-full flex-col justify-end pb-12 lg:pb-16">
            <h1 className="font-serif text-[44px] font-medium uppercase leading-none tracking-[0.04em] text-white lg:text-[56px]">
              OUR STORY
            </h1>
          </Container>
        </section>

        {/* Where Time Meets Exploration */}
        <section
          aria-labelledby="about-exploration-heading"
          className="bg-black py-14 sm:py-20 lg:py-32"
        >
          <Container>
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="font-sans text-[20px] font-medium uppercase tracking-[0.08em] text-white">
                  SIDUS AUSTRIS
                </p>
              </div>


              <div className="lg:col-span-8">
                <h2
                  id="about-exploration-heading"
                  className="font-serif text-[clamp(24px,3vw,40px)] font-semibold uppercase leading-[1.15] tracking-[0.02em] text-white"
                >
                  WHERE TIME MEETS EXPLORATION
                </h2>

                <p className="mt-8 max-w-[720px] font-sans text-[clamp(15px,1.5vw,20px)] font-normal leading-[1.6] text-white/85">
                  We Create Australian-Inspired Timepieces That Combine Refined
                  Design, Reliable Performance And Everyday Durability For Those
                  Who Explore Beyond The Ordinary.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-y-4 sm:grid-cols-2 sm:gap-x-6 lg:mt-10">
                  <p className="max-w-[350px] border-l border-brand-gold/60 pl-6 font-sans text-[14px] font-light leading-[28px] text-white/70">
                    From The First Concept To The Final Detail, Every Timepiece
                    Reflects Our Commitment To Quality, Functionality And
                    Timeless Design.
                  </p>

                  <p className="max-w-[350px] pl-6 font-sans text-[14px] font-light leading-[28px] text-white/70">
                    Our Watches Are More Than Instruments For Measuring Time —
                    They Are Companions For  Journey And Every New Horizon.
                  </p>
                </div>
              </div>

            </div>
          </Container>
        </section>

        {/* Our Craft */}
        <section
          aria-labelledby="about-craft-heading"
          className="bg-black py-14 sm:py-16 lg:py-20"
        >
          <Container>
            <div className="mx-auto max-w-[680px] text-center">
              <h2
                id="about-craft-heading"
                className="font-serif text-[clamp(28px,8vw,40px)] font-semibold uppercase tracking-[0.02em] text-white lg:text-[40px]"
              >
                OUR CRAFT
              </h2>
              <p className="mt-2 font-sans text-[18px] font-normal text-white/80">
                Where Design Meets Precision
              </p>
              <p className="mt-4 font-sans text-[14px] font-light leading-6 text-white/65 sm:text-[16px] sm:leading-[28px]">
                Every Detail Matters. From Carefully Considered Proportions To
                The Finishing Of Each Component, Our Approach Brings Together
                Aesthetics, Engineering And Functionality.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-2">
              {/* Left Craft Card */}
              <div className="relative aspect-square w-full overflow-hidden bg-surface-card">
                <Image
                  src="/images/about/craft-crown.jpg"
                  alt="Macro detail of brushed stainless steel watch case and engraved compass crown"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 right-5 max-w-[280px] text-right sm:bottom-7 sm:right-7">
                  <div className="mb-2.5 ml-auto h-px w-10 bg-brand-gold" />
                  <p className="font-sans text-[14px] font-light leading-6 text-white/85 sm:text-[16px] sm:leading-[28px]">
                    Every Detail Is Carefully Designed To Ensure Quality,
                    Strength And Timeless Style.
                  </p>
                </div>
              </div>

              {/* Right Craft Card */}
              <div className="relative aspect-square w-full overflow-hidden bg-surface-card">
                <Image
                  src="/images/about/craft-bracelet.jpg"
                  alt="Macro close-up of brushed stainless steel bracelet links"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-transparent"
                />
                <div className="absolute right-5 top-5 max-w-[280px] text-right sm:right-7 sm:top-7">
                  <div className="mb-2.5 ml-auto h-px w-10 bg-brand-gold" />
                  <p className="font-sans text-[14px] font-light leading-6 text-white/85 sm:text-[16px] sm:leading-[28px]">
                    Carefully Crafted Metal Links Provide A Smooth Finish,
                    Lasting Strength And Everyday Comfort.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Vision Statement */}
        <section
          aria-label="Our Vision"
          className="bg-black py-14 sm:py-20 lg:py-32"
        >
          <Container>
            <p className="mx-auto max-w-[780px] text-center font-serif text-[clamp(28px,8vw,40px)] font-semibold uppercase leading-[1.2] tracking-[0.01em] text-white lg:text-[40px] lg:leading-[1.25]">
              OUR VISION IS TO CREATE DISTINCTIVE TIMEPIECES THAT BRING TOGETHER
              TIMELESS DESIGN, PRECISION AND QUALITY. INSPIRED BY THE BEAUTY OF
              AUSTRALIA&apos;S LANDSCAPES.
            </p>
          </Container>
        </section>


      </main>

      <Footer />
    </div>
  );
}
