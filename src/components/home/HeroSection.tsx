import Image from "next/image";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  return (
    <section
      aria-label="Hero"
      className="relative h-[min(520px,calc(100svh-88px))] min-h-[480px] w-full overflow-hidden bg-[#080A0D] lg:h-[650px]"
    >
      <Image
        src="/images/hero/hero-watches.jpg"
        alt="Two Sidus Austris stainless steel watches resting on dark stone"
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover object-[72%_center] lg:object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
      />

      <Container className="relative z-10 flex h-full flex-col justify-end pb-8 lg:pb-15">
        <div className="relative w-full max-w-[660px]">
          <p className="mb-3 max-w-[120px] font-sans text-[19px] font-normal leading-7 text-white/80 lg:hidden">
            Built for Every Horizon
          </p>

          <div className="mb-4 hidden lg:absolute lg:bottom-[68px] lg:left-[328px] lg:mb-0 lg:block">
            <p className="max-w-[120px] font-sans text-[24px] font-normal leading-[36px] text-white/80">
              Built for Every Horizon
            </p>
          </div>

          <h1 className="font-serif text-[clamp(2.25rem,10vw,3.5rem)] font-medium uppercase leading-[1.05] tracking-[0.03em] text-white sm:text-[56px] sm:leading-[64px] sm:tracking-[0.04em]">
            SET BY THE
            <br />
            SOUTHERN SKY
          </h1>
        </div>
      </Container>
    </section>
  );
}
