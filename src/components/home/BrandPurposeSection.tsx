import { ArrowCircleButton } from "@/components/ui/ArrowCircleButton";
import { Container } from "@/components/ui/Container";

export function BrandPurposeSection() {
  return (
    <section id="brand-purpose" className="bg-black py-28 lg:py-32">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white">
              SIDUS AUSTRIS
            </h2>
            <p className="mt-5 max-w-[260px] text-[12.5px] font-light leading-[1.75] text-white/75">
              The purpose behind Sidus Austris is to create timepieces that
              connect the beauty of the Southern Sky with the spirit of
              exploration.
            </p>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-8">
            <p className="font-serif text-[32px] font-semibold uppercase leading-[1.12] tracking-[0.01em] lg:text-[40px]">
              <span className="text-white">
                BENEATH THE SOUTHERN SKY, EVERY STAR TELLS A STORY.
              </span>{" "}
              <span className="text-[#7E7C76]">
                INSPIRED BY ENDLESS, VAST, HORIZONS AND THE SPIRIT DISCOVERY.
              </span>
            </p>

            <div className="mt-8">
              <ArrowCircleButton
                href="#new-collection"
                label="Explore the collection"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
