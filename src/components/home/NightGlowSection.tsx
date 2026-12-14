"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";

type NightGlowToggleProps = {
  isNight: boolean;
  onToggle: () => void;
  className: string;
};

function NightGlowToggle({
  isNight,
  onToggle,
  className,
}: NightGlowToggleProps) {
  return (
    <button
      type="button"
      aria-pressed={isNight}
      onClick={onToggle}
      className={`items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-normal transition-colors duration-700 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-4 cursor-pointer ${
        isNight
          ? "border-black/25 bg-black text-white hover:bg-neutral-900 focus-visible:outline-black"
          : "border-white/25 bg-black text-white hover:border-white/50 focus-visible:outline-[#B59B76]"
      } ${className}`}
    >
      <span>{isNight ? "Night" : "Daylight"}</span>
      <span
        aria-hidden="true"
        className={`h-3 w-3 rounded-full transition-colors duration-700 ease-in-out motion-reduce:transition-none ${
          isNight ? "bg-[#C2A682]" : "bg-white"
        }`}
      />
    </button>
  );
}

export function NightGlowSection() {
  const [isNight, setIsNight] = useState(false);
  const toggleNight = () => setIsNight((prev) => !prev);

  return (
    <section
      id="night-glow"
      className={`${isNight ? "bg-white" : "bg-black"} pt-20 pb-16 transition-colors duration-700 ease-in-out motion-reduce:transition-none sm:pt-28 sm:pb-20 lg:pt-48 lg:pb-20`}
      aria-labelledby="night-glow-heading"
    >
      <Container>
        <div className="mx-auto max-w-[720px] text-center">
          <h2
            id="night-glow-heading"
            className={`font-serif text-[clamp(1.75rem,8vw,2.5rem)] font-semibold uppercase leading-[1.1] transition-colors duration-700 ease-in-out motion-reduce:transition-none sm:text-[40px] ${
              isNight ? "text-neutral-900" : "text-white"
            }`}
          >
            A GLOW THAT GUIDES THE NIGHT
          </h2>
          <p
            className={`mx-auto mt-3 max-w-[480px] text-[16px] font-light leading-[1.65] transition-colors duration-700 ease-in-out motion-reduce:transition-none ${
              isNight ? "text-neutral-700" : "text-white/70"
            }`}
          >
            Designed To Shine In The Darkness, Its Night Glow Keeps You
            Connected To Time, Wherever Your Journey Takes You.
          </p>
        </div>

        <NightGlowToggle
          isNight={isNight}
          onToggle={toggleNight}
          className="inline-flex mt-10 mb-4 sm:hidden"
        />

        {/* Watch Triptych */}
        <div className="mx-auto mt-0 w-full sm:mt-14">
          <div className="flex items-center justify-center gap-3 sm:gap-6 lg:gap-8">
            {/* Left Angled Profile */}
            <div className="relative hidden h-[220px] max-w-[320px] flex-1 md:block sm:h-[340px] lg:h-[440px]">
              <Image
                src="/images/night-glow/watch-left-cutout.png"
                alt="Left angled profile showing luminous watch indices"
                fill
                sizes="(min-width: 1024px) 285px, 25vw"
                className={`object-contain transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
                  isNight ? "opacity-0" : "opacity-100"
                }`}
              />
              <Image
                src="/images/night-glow/outrider-angle-right-cutout.png"
                alt="Left angled view of the silver Outrider watch"
                fill
                sizes="(min-width: 1024px) 285px, 25vw"
                className={`object-contain scale-x-[0.77] scale-y-[0.86] transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
                  isNight ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>

            {/* Center Watch (666 x 730 on desktop) with Night / Daylight Toggle */}
            <div
              className={`relative h-[320px] w-full max-w-[310px] shrink-0 overflow-hidden transition-colors duration-700 ease-in-out motion-reduce:transition-none sm:h-[480px] sm:w-[438px] sm:max-w-none lg:h-[730px] lg:w-[clamp(480px,50vw,666px)] ${
                isNight ? "rounded-2xl bg-white" : "bg-black"
              }`}
            >
              {/* Night / Daylight Pill Toggle */}
              <NightGlowToggle
                isNight={isNight}
                onToggle={toggleNight}
                className="absolute left-4 top-4 z-20 hidden sm:inline-flex sm:left-6 sm:top-6"
              />

              <Image
                src="/images/night-glow/watch-center-night.png"
                alt="Front view of Sidus Austris watch showing glowing cyan night lume"
                fill
                sizes="(min-width: 1332px) 666px, (min-width: 1024px) 50vw, (min-width: 640px) 438px, 310px"
                className={`object-contain transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
                  isNight ? "opacity-0" : "opacity-100"
                }`}
              />
              <Image
                src="/images/night-glow/outrider-front-transparent.png"
                alt="Front view of the silver Outrider watch"
                fill
                sizes="(min-width: 1332px) 666px, (min-width: 1024px) 50vw, (min-width: 640px) 438px, 310px"
                className={`object-contain scale-[1.58] transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
                  isNight ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>

            {/* Right Angled Profile */}
            <div className="relative hidden h-[220px] max-w-[320px] flex-1 md:block sm:h-[340px] lg:h-[440px]">
              <Image
                src="/images/night-glow/watch-right-cutout.png"
                alt="Right angled profile showing luminous watch indices"
                fill
                sizes="(min-width: 1024px) 285px, 25vw"
                className={`object-contain transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
                  isNight ? "opacity-0" : "opacity-100"
                }`}
              />
              <Image
                src="/images/night-glow/outrider-angle-left-cutout.png"
                alt="Right angled view of the silver Outrider watch"
                fill
                sizes="(min-width: 1024px) 285px, 25vw"
                className={`object-contain scale-x-[0.83] scale-y-[0.86] transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
                  isNight ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
