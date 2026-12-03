import { ArrowCircleButton } from "@/components/ui/ArrowCircleButton";
import { Container } from "@/components/ui/Container";

export function ClosingStatementSection() {
  return (
    <section
      aria-label="Brand statement"
      className="bg-black py-24 lg:py-28"
    >
      <Container>
        <div className="mx-auto max-w-[940px] text-center">
          <p className="font-serif text-[30px] font-semibold uppercase leading-[1.2] tracking-[0.01em] lg:text-[38px]">
            <span className="text-white">
              FROM THE QUIET DEPTHS OF THE SOUTHERN OCEAN TO THE ENDLESS SKIES
              ABOVE, EVERY TIMEPIECE CARRIES
            </span>{" "}
            <span className="text-[#7E7C76]">
              A STORY OF DISCOVERY, PRECISION, AND ADVENTURE
            </span>
          </p>

          <div className="mt-9 flex justify-center">
            <ArrowCircleButton
              href="#new-collection"
              label="Discover Sidus Austris collection"
            />
          </div>

          <p className="mt-10 text-[12px] font-light text-white/75">
            Set By The Southern Sky. Built For Every Horizon.
          </p>
        </div>
      </Container>
    </section>
  );
}
