import { ArrowCircleButton } from "@/components/ui/ArrowCircleButton";
import { Container } from "@/components/ui/Container";

export function ClosingStatementSection() {
  return (
    <section aria-label="Brand statement" className="bg-black py-24 lg:py-28">
      <Container>
        <div className="mx-auto max-w-[1140px] text-center">
          <p className="font-serif text-40px] font-semibold uppercase leading-[1.2] tracking-[0.01em] lg:text-[40px]">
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
              href="#new-collection"
              label="Discover Sidus Austris collection"
              size="lg"
            />
          </div>


          <p className="mt-10 text-[16px] font-light text-white/75">
            Set By The Southern Sky. Built For Every Horizon.
          </p>
        </div>
      </Container>
    </section>
  );
}
