import { ArrowCircleButton } from "@/components/ui/ArrowCircleButton";
import { Container } from "@/components/ui/Container";

export function ClosingStatementSection() {
  return (
    <section aria-label="Brand statement" className="bg-black py-16 sm:py-20 lg:py-38">
      <Container>
        <div className="mx-auto max-w-[1140px] text-center">
          <p className="font-serif text-[26px] font-semibold uppercase leading-[1.2] tracking-[0.01em] sm:text-[32px] lg:text-[40px]">
            <span className="text-white">
              FROM THE QUIET DEPTHS OF THE SOUTHERN OCEAN TO THE ENDLESS SKIES
              ABOVE, EVERY
            </span>{" "}
            <span className="text-[#7E7C76]">
              TIMEPIECE CARRIES A STORY OF DISCOVERY, PRECISION, AND ADVENTURE
            </span>
          </p>

          <div className="mt-9 flex justify-center">
            <ArrowCircleButton
              href="/shop"
              label="Discover Sidus Austris collection"
              size="lg"
            />
          </div>

          <p className="mt-8 text-[14px] font-light text-white/75 sm:mt-10 sm:text-[16px]">
            Set By The Southern Sky. Built For Every Horizon.
          </p>
        </div>
      </Container>
    </section>
  );
}
