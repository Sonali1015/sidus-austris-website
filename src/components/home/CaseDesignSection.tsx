import Image from "next/image";
import { Container } from "@/components/ui/Container";

export function CaseDesignSection() {
  return (
    <section
      id="case-design"
      aria-labelledby="case-design-heading"
      className="relative bg-black"
    >
      {/* Panel 1: Case Design (sticks while Bracelet Design slides up over it) */}
      <div className="relative z-10 min-h-0 bg-black py-14 sm:py-20 lg:sticky lg:top-0 lg:min-h-screen lg:py-36">
        <Container>
          {/* Top-Right Section Heading */}
          <div className="mb-8 flex justify-end lg:mb-10">
            <h2
              id="case-design-heading"
              className="font-serif text-[clamp(1.75rem,7vw,2.5rem)] font-semibold uppercase leading-[1.15] tracking-[0.02em] text-white sm:text-[32px] lg:text-[40px]"
            >
              ENGINEERED WITH PRECISION
            </h2>
          </div>

          {/* Two-Column Asymmetric Layout */}
          <div className="grid grid-cols-1 items-start gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Eyebrow, Description, CTA, and Secondary Detail Image */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="inline-flex items-center gap-2 font-sans text-[12px] font-medium uppercase tracking-[0.12em] text-white/80">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-brand-gold"
                  />
                  <span>CASE DESIGN</span>
                </p>

                <p className="mt-5 max-w-[400px] font-sans text-[16px] font-light leading-[28px] text-white/75">
                  Every curve, edge, and surface is carefully crafted to deliver
                  a distinctive balance of strength, durability, and refined
                  design.
                </p>


              </div>

              {/* Smaller Left Profile Image */}
              <div className="relative mt-8 hidden aspect-[4/5] w-full max-w-[300px] overflow-hidden border border-white/10 bg-surface-card sm:mt-12 lg:mt-16 lg:block">
                <Image
                  src="/images/casedesign2.png"
                  alt="Side profile of the Sidus Austris watch case showing brushed steel lugs and bevels"
                  fill
                  sizes="(min-width: 1024px) 300px, 80vw"
                  className="object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* Right Column: Large Close-Up Watch Case Image */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-white/10 bg-surface-card lg:h-[600px] lg:aspect-auto">
                <Image
                  src="/images/casedesign.png"
                  alt="Close-up of the Sidus Austris watch case highlighting metal construction, crown, and finishing"
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Panel 2: Bracelet Design (slides up from bottom over Case Design on scroll) */}
      <div
        id="bracelet-design"
        aria-labelledby="bracelet-design-heading"
        className="relative z-20 min-h-0 border-t border-white/15 bg-black py-14 shadow-[0_-24px_60px_rgba(0,0,0,0.9)] sm:py-20 lg:min-h-screen lg:py-36"
      >
        <Container>
          {/* Top-Left Section Heading */}
          <div className="mb-8 flex justify-start lg:mb-10">
            <h2
              id="bracelet-design-heading"
              className="font-serif text-[clamp(1.75rem,7vw,2.5rem)] font-semibold uppercase leading-[1.15] tracking-[0.02em] text-white sm:text-[32px] lg:text-[40px]"
            >
              CRAFTED FOR EVERY MOMENT
            </h2>
          </div>

          {/* Two-Column Asymmetric Layout */}
          <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Large Close-Up Bracelet Macro Image */}
            <div className="lg:col-span-7">
              <div className="relative aspect-square w-full overflow-hidden border border-white/10 bg-surface-card lg:h-[600px] lg:aspect-auto">
                <Image
                  src="/images/case-design/bracelet-macro.jpg"
                  alt="Macro close-up of the Sidus Austris brushed stainless steel bracelet links and finishing"
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Right Column: Eyebrow, Description, and CTA */}
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="inline-flex items-center gap-2 font-sans text-[12px] font-medium uppercase tracking-[0.12em] text-white/80">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-brand-gold"
                />
                <span>BRACELET DESIGN</span>
              </p>

              <p className="mt-5 max-w-[400px] font-sans text-[16px] font-light leading-[28px] text-white/75">
                Designed for comfort and lasting elegance, every bracelet link
                combines precision craftsmanship with a seamless, refined fit.
              </p>


            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
