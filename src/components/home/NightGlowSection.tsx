"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";

export function NightGlowSection() {
  const [isNight, setIsNight] = useState(true);

  return (
    <section
      id="night-glow"
      className="bg-black py-28 lg:py-32"
      aria-labelledby="night-glow-heading"
    >
      <Container>
        <div className="mx-auto max-w-[540px] text-center">
          <h2
            id="night-glow-heading"
            className="font-serif text-[32px] font-semibold uppercase tracking-[0.02em] text-white lg:text-[36px]"
          >
            A GLOW THAT GUIDES THE NIGHT
          </h2>
          <p className="mx-auto mt-3 max-w-[440px] text-[12px] font-light leading-[1.65] text-white/75">
            Designed To Shine In The Darkness, Its Night Glow Keeps You
            Connected To Time, Wherever Your Journey Takes You.
          </p>
        </div>

        {/* Watch Triptych */}
        <div className="relative mx-auto mt-14 max-w-[1120px]">
          {/* Night / Day Pill Toggle positioned upper-left of center watch */}
          <div className="mb-4 flex justify-center lg:absolute lg:left-[31%] lg:top-8 lg:z-10 lg:mb-0">
            <button
              type="button"
              aria-pressed={isNight}
              onClick={() => setIsNight((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/80 px-3.5 py-1.5 text-[11px] font-normal text-white transition-colors hover:border-white/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76] cursor-pointer"
            >
              <span>{isNight ? "Night" : "Day"}</span>
              <span
                aria-hidden="true"
                className={`h-3 w-3 rounded-full transition-colors duration-300 ${
                  isNight ? "bg-[#C2A682]" : "bg-white"
                }`}
              />
            </button>
          </div>

          <div className="grid grid-cols-3 items-center justify-items-center gap-6 lg:gap-12">
            {/* Left Angled Profile */}
            <div className="relative h-[300px] w-[180px] lg:h-[360px] lg:w-[220px]">
              <Image
                src="/images/night-glow/watch-left.svg"
                alt="Left angled profile showing luminous watch indices"
                fill
                className="object-contain"
              />
            </div>

            {/* Center Front Watch */}
            <div className="relative h-[380px] w-[280px] lg:h-[460px] lg:w-[340px]">
              <Image
                src={
                  isNight
                    ? "/images/night-glow/watch-center-night.svg"
                    : "/images/night-glow/watch-center-day.svg"
                }
                alt={
                  isNight
                    ? "Front view of Sidus Austris watch showing glowing cyan night lume"
                    : "Front view of Sidus Austris watch in daylight mode"
                }
                fill
                className="object-contain transition-opacity duration-300"
              />
            </div>

            {/* Right Angled Profile */}
            <div className="relative h-[300px] w-[180px] lg:h-[360px] lg:w-[220px]">
              <Image
                src="/images/night-glow/watch-right.svg"
                alt="Right angled profile showing luminous watch indices"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
