import Image from "next/image";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  return (
    <section
      aria-label="Hero"
      className="relative h-[650px] w-full overflow-hidden bg-[#080A0D]"
    >
      <Image
        src="/images/hero/hero-watches.jpg"
        alt="Two Sidus Austris stainless steel watches resting on dark stone"
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
      />

      <Container className="relative z-10 flex h-full flex-col justify-end pb-10 lg:pb-15">
        <div className="relative w-full max-w-[660px]">
          <div className="mb-4 md:absolute md:bottom-[68px] md:left-[328px] md:mb-0">
            <p className="max-w-[120px] font-sans text-[24px] font-normal leading-[36px] text-white/80">
              Built for Every Horizon
            </p>
          </div>

          <h1 className="font-serif text-[56px] font-medium uppercase leading-[64px] tracking-[0.04em] text-white">
            SET BY THE
            <br />
            SOUTHERN SKY
          </h1>
        </div>
      </Container>
    </section>
  );
}
