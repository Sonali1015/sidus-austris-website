import { ArrowCircleButton } from "@/components/ui/ArrowCircleButton";
import { Container } from "@/components/ui/Container";

export function BrandPurposeSection() {
  return (
    <section id="brand-purpose" className="bg-black py-28 lg:py-42">
      <Container>
        <div className="flex flex-col items-start gap-12 lg:flex-row lg:gap-20 xl:gap-[176px]">
          {/* Left Column */}
          <div className="w-full max-w-[295px] shrink-0">
            <h2 className="font-sans text-[20px] font-medium uppercase leading-[28px] tracking-[0.04em] text-white">
              SIDUS AUSTRIS
            </h2>
            <p className="mt-5 text-justify font-sans text-[16px] font-normal leading-[26px] text-white/70">
              The purpose behind Sidus Austris is to create timepieces that
              connect the beauty of the Southern Sky with the spirit of
              exploration.
            </p>
          </div>

          {/* Right Column aligned to 2nd line of left paragraph on lg+ */}
          <div className="flex-1 lg:pt-[74px]">
            <p className="font-serif text-[30px] font-semibold uppercase leading-[1.35] sm:text-[34px] lg:text-[40px] lg:leading-[56px]">
              <span className="text-white">
                BENEATH THE SOUTHERN SKY, EVERY STAR TELLS A STORY.
              </span>{" "}
              <span className="text-brand-muted">
                INSPIRED BY ENDLESS, VAST,
              </span>
            </p>

            <div className="flex flex-col-reverse items-start gap-8 lg:flex-row lg:items-start lg:gap-4">
              <div className="shrink-0 lg:-ml-8 lg:-mt-0">
                <ArrowCircleButton
                  href="#new-collection"
                  label="Explore the collection"
                  size="lg"
                />
              </div>
              <p className="font-serif text-[30px] font-semibold uppercase leading-[1.35] tracking-[0.01em] text-[#7E7C76] sm:text-[34px] lg:text-[40px] lg:leading-[56px]">
                HORIZONS AND THE SPIRIT DISCOVERY.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
