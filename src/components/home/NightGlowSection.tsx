"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";

export function NightGlowSection() {
  const [isNight, setIsNight] = useState(true);

  return (
    <section
      id="night-glow"
      className="bg-black pt-36 pb-28 lg:pt-48 lg:pb-20"
      aria-labelledby="night-glow-heading"
    >
      <Container>
        <div className="mx-auto max-w-[720px] text-center">
          <h2
            id="night-glow-heading"
            className="font-serif text-[40px] font-semibold uppercase  text-white lg:text-[40px]"
          >
            A GLOW THAT GUIDES THE NIGHT
          </h2>
          <p className="mx-auto mt-3 max-w-[480px] text-[16px] font-light leading-[1.65] text-white/70">
            Designed To Shine In The Darkness, Its Night Glow Keeps You
            Connected To Time, Wherever Your Journey Takes You.
          </p>
        </div>

        {/* Watch Triptych */}
        <div className="mx-auto mt-14 w-full">
          <div className="flex items-center justify-center gap-3 sm:gap-6 lg:gap-8">
            {/* Left Angled Profile */}
            <div className="relative h-[220px] flex-1 max-w-[320px] sm:h-[340px] lg:h-[440px]">
              <Image
                src="/images/night-glow/watch-left.jpg"
                alt="Left angled profile showing luminous watch indices"
                fill
                sizes="(min-width: 1024px) 285px, 25vw"
                className="object-contain"
              />
            </div>

            {/* Center Watch (666 x 730 on desktop) with Night / Daylight Toggle */}
            <div
              className={`relative h-[340px] w-[310px] shrink-0 overflow-hidden transition-colors duration-300 sm:h-[480px] sm:w-[438px] lg:h-[730px] lg:w-[666px] ${isNight ? "bg-black" : "rounded-2xl bg-white"
                }`}
            >
              {/* Night / Daylight Pill Toggle */}
              <button
                type="button"
                aria-pressed={isNight}
                onClick={() => setIsNight((prev) => !prev)}
                className={`absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 cursor-pointer sm:left-6 sm:top-6 ${isNight
                  ? "border-white/25 bg-black/80 text-white hover:border-white/50 focus-visible:outline-[#B59B76]"
                  : "border-black bg-black text-white hover:bg-neutral-900 focus-visible:outline-black"
                  }`}
              >
                <span>{isNight ? "Night" : "Daylight"}</span>
                <span
                  aria-hidden="true"
                  className={`h-3 w-3 rounded-full transition-colors duration-300 ${isNight ? "bg-[#C2A682]" : "bg-white"
                    }`}
                />
              </button>

              <Image
                src="/images/night-glow/watch-center-night.jpg"
                alt="Front view of Sidus Austris watch showing glowing cyan night lume"
                fill
                sizes="(min-width: 1024px) 666px, (min-width: 640px) 438px, 310px"
                className={`object-contain transition-opacity duration-300 ${isNight ? "opacity-100" : "opacity-0"
                  }`}
              />
              <Image
                src="/images/night-glow/watch-center-day.jpg"
                alt="Front view of Sidus Austris watch in daylight mode"
                fill
                sizes="(min-width: 1024px) 666px, (min-width: 640px) 438px, 310px"
                className={`object-contain transition-opacity duration-300 ${isNight ? "opacity-0" : "opacity-100"
                  }`}
              />
            </div>

            {/* Right Angled Profile */}
            <div className="relative h-[220px] flex-1 max-w-[320px] sm:h-[340px] lg:h-[440px]">
              <Image
                src="/images/night-glow/watch-right.jpg"
                alt="Right angled profile showing luminous watch indices"
                fill
                sizes="(min-width: 1024px) 285px, 25vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
