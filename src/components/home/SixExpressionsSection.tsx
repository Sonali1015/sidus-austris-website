"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SIX_EXPRESSIONS } from "@/data/home";
import { ArrowCircleButton } from "@/components/ui/ArrowCircleButton";
import { Container } from "@/components/ui/Container";

const VIEW_CYCLE_MS = 2400;

export function SixExpressionsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewIndex, setViewIndex] = useState(0);
  const activeWatch = SIX_EXPRESSIONS[activeIndex];
  const activeViews = activeWatch.views?.length
    ? activeWatch.views
    : [activeWatch.image];
  const viewCount = activeViews.length;

  useEffect(() => {
    if (viewCount <= 1) return;

    const timer = window.setInterval(() => {
      setViewIndex((prev) => (prev + 1) % viewCount);
    }, VIEW_CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex, viewCount]);

  const handleSelectExpression = (idx: number) => {
    setActiveIndex(idx);
    setViewIndex(0);
  };

  return (
    <section
      id="six-expressions"
      aria-labelledby="six-expressions-heading"
      className="relative min-h-[700px] w-full overflow-hidden bg-[#061322] py-16 lg:py-20"
    >
      {SIX_EXPRESSIONS.map((watch, idx) => (
        <Image
          key={watch.id}
          src={watch.backdropImage}
          alt=""
          fill
          priority={idx === 0}
          aria-hidden="true"
          sizes="100vw"
          className={`object-cover object-center transition-opacity duration-700 ${
            idx === activeIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-black/45"
      />

      <Container className="relative z-10">
        <div className="grid min-h-[580px] grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <div className="flex flex-col justify-between py-2 lg:col-span-4">
            <div>
              <h2
                id="six-expressions-heading"
                className="font-serif text-[32px] font-semibold uppercase leading-[1.2] tracking-[0.01em] text-white lg:text-[40px] lg:leading-[52px]"
              >
                SIX EXPRESSIONS.
                <br />
                ONE VISION.
              </h2>
              <p className="mt-5 max-w-[300px] font-sans text-[16px] font-normal leading-[28px] text-white/85">
                Discover Six Distinctive Timepieces, Each Inspired By A Unique
                Element And Crafted With Precision, Clarity, And Timeless
                Design. Different In Character, United By One Vision.
              </p>
            </div>

            <div className="mt-8 lg:mt-0">
              <Link
                href="#new-collection"
                className="inline-block text-[13px] font-medium text-white underline-offset-4 transition-opacity hover:underline hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76]"
              >
                Explore Collection
              </Link>
            </div>
          </div>

          {/* Center Vertical Thumbnail Selector */}
          <div
            role="tablist"
            aria-label="Select timepiece expression"
            className="flex flex-row flex-wrap items-center justify-center gap-3.5 lg:col-span-2 lg:flex-col"
          >
            {SIX_EXPRESSIONS.map((watch, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={watch.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${watch.indexLabel} ${watch.name}`}
                  onClick={() => handleSelectExpression(idx)}
                  className={`relative flex h-[64px] w-[64px] items-center justify-center overflow-hidden rounded-xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B59B76] cursor-pointer ${
                    isSelected
                      ? "border border-white/45 bg-white/10 shadow-lg backdrop-blur-sm"
                      : "border border-transparent opacity-80 hover:opacity-100 hover:bg-white/5"
                  }`}
                >
                  <Image
                    src={watch.image}
                    alt=""
                    width={46}
                    height={60}
                    className="h-[52px] w-auto object-contain"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Active Showcase */}
          <div
            role="tabpanel"
            aria-label={activeWatch.name}
            className="flex flex-col justify-between py-2 lg:col-span-6"
          >
            {/* Top-Right Counter & Title */}
            <div className="w-[260px] self-end">
              <div className="mb-3 h-px w-full bg-white/40" />
              <p className="text-[11px] font-light tracking-[0.06em] text-white/80">
                {activeWatch.indexLabel}
              </p>
              <p className="mt-0.5 font-serif text-[22px] font-medium tracking-[0.01em] text-white">
                {activeWatch.name}
              </p>
            </div>

            {/* Active Watch Showcase (cycles Full -> Left -> Right) */}
            <div className="relative mx-auto my-6 h-[360px] w-[280px] lg:h-[460px] lg:w-[360px]">
              {activeViews.map((viewSrc, idx) => (
                <Image
                  key={`${activeWatch.id}-${viewSrc}`}
                  src={viewSrc}
                  alt={idx === 0 ? activeWatch.alt : ""}
                  fill
                  aria-hidden={idx !== 0}
                  sizes="(min-width: 1024px) 360px, 280px"
                  className={`object-contain drop-shadow-[0_28px_48px_rgba(0,0,0,0.75)] transition-opacity duration-700 ${
                    idx === viewIndex ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>

            {/* Bottom-Right CTA */}
            <div className="self-end">
              <ArrowCircleButton
                href={activeWatch.href}
                label={`View ${activeWatch.name}`}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
