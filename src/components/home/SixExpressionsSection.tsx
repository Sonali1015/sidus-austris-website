"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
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
  const mobileExpressions = [-1, 0, 1].map((offset) => {
    const index =
      (activeIndex + offset + SIX_EXPRESSIONS.length) % SIX_EXPRESSIONS.length;

    return { watch: SIX_EXPRESSIONS[index], index };
  });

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

  const handlePreviousExpression = () => {
    handleSelectExpression(
      (activeIndex + SIX_EXPRESSIONS.length - 1) % SIX_EXPRESSIONS.length,
    );
  };

  const handleNextExpression = () => {
    handleSelectExpression((activeIndex + 1) % SIX_EXPRESSIONS.length);
  };

  return (
    <section
      id="six-expressions"
      aria-label="Six Expressions. One Vision."
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#061322] lg:min-h-[700px]"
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
        className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/65 lg:bg-gradient-to-r lg:from-black/50 lg:via-black/20 lg:to-black/45"
      />

      <Container className="relative z-10 min-h-[100svh] lg:hidden">
        <div className="relative flex min-h-[100svh] flex-col pt-16 pb-8">
          <p className="absolute top-8 right-0 font-sans text-[14px] font-light tracking-[0.06em] text-white">
            {activeWatch.indexLabel}
          </p>

          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-[28px] font-semibold uppercase leading-[1.25] tracking-[0.01em] text-white">
              SIX EXPRESSIONS.
              <br />
              ONE VISION.
            </h2>
            <Link
              href={activeWatch.href}
              aria-label={`View ${activeWatch.name}`}
              className="relative z-20 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#B59B76] text-[white] transition-colors hover:bg-[#b89f7a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <ArrowUpRight
                className="h-8 w-8 stroke-[1.5]"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="relative -mx-4 mt-3 flex h-[38px] w-[171px] items-center bg-[#000000] px-5">
            <p className="font-serif text-[16px] font-medium text-white">
              {activeWatch.name}
            </p>
          </div>

          <div className="relative mx-auto mt-3 h-[256px] max-h-[calc(100svh_-_464px)] w-[230px]">
            {activeViews.map((viewSrc, idx) => (
              <Image
                key={`${activeWatch.id}-mobile-${viewSrc}`}
                src={viewSrc}
                alt={idx === 0 ? activeWatch.alt : ""}
                width={230}
                height={280}
                aria-hidden={idx !== 0}
                sizes="230px"
                className={`absolute inset-0 h-full w-full object-contain drop-shadow-[0_28px_48px_rgba(0,0,0,0.75)] transition-opacity duration-700 ${
                  idx === viewIndex ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          <div
            role="group"
            aria-label="Expression controls"
            className="absolute top-[min(520px,calc(100svh_-_227px))] right-0 left-0 z-20 py-3"
          >
            <div
              role="tablist"
              aria-label="Selected timepiece expression"
              className="flex items-center justify-center gap-1"
            >
              {mobileExpressions.map(({ watch, index }) => {
                const isSelected = index === activeIndex;

                return (
                  <button
                    key={watch.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`${watch.indexLabel} ${watch.name}`}
                    onClick={() => handleSelectExpression(index)}
                    className={`flex shrink-0 cursor-pointer items-center justify-center transition-all duration-300 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B59B76] ${
                      isSelected
                        ? "h-[116px] w-[80px] border border-white/80 bg-white/10 backdrop-blur-sm"
                        : "h-[92px] w-[56px] border border-white/30 bg-white/5 opacity-45 backdrop-blur-sm"
                    }`}
                  >
                    <Image
                      src={watch.image}
                      alt=""
                      width={84}
                      height={96}
                      className={`w-auto object-contain transition-all duration-300 ${
                        isSelected ? "h-[100px]" : "h-[82px]"
                      } ${isSelected ? "" : "scale-90 blur-[1px]"}`}
                    />
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              aria-label={`Previous expression: ${
                SIX_EXPRESSIONS[
                  (activeIndex + SIX_EXPRESSIONS.length - 1) %
                    SIX_EXPRESSIONS.length
                ].name
              }`}
              onClick={handlePreviousExpression}
              className="absolute top-1/2 left-0 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/35 text-white backdrop-blur-sm focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B59B76]"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={`Next expression: ${
                SIX_EXPRESSIONS[(activeIndex + 1) % SIX_EXPRESSIONS.length].name
              }`}
              onClick={handleNextExpression}
              className="absolute top-1/2 right-0 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/35 text-white backdrop-blur-sm focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B59B76]"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-auto flex items-center justify-between gap-4 pt-6">
            <Link
              href="/shop"
              className="flex min-h-12 w-full items-center justify-center rounded-full border border-white/70 bg-black/25 px-5 font-sans text-[14px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#061322] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76]"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </Container>

      <Container className="relative z-10 hidden lg:block">
        <div className="grid min-h-0 grid-cols-1 items-stretch gap-5 py-10 sm:gap-8 sm:py-12 lg:min-h-[760px] lg:grid-cols-12 lg:gap-0 lg:py-0">
          {/* Left Column */}
          <div className="flex flex-col justify-between pt-0 pb-0 lg:col-span-4 lg:py-16 lg:pr-8">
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
                href="/shop#timepieces"
                className="inline-block font-sans text-[16px] font-semibold leading-none text-white underline-offset-4 transition-opacity hover:underline hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76] lg:text-[24px]"
              >
                Explore Collection
              </Link>
            </div>
          </div>

          {/* Center Vertical Thumbnail Selector with Right Divider Line */}
          <div
            role="tablist"
            aria-label="Select timepiece expression"
            className="no-scrollbar flex w-full flex-row flex-nowrap items-center justify-start gap-2 overflow-x-auto py-2 lg:col-span-2 lg:flex-col lg:items-end lg:justify-center lg:gap-3 lg:overflow-visible lg:border-r lg:border-white/35 lg:py-10 lg:pr-8"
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
                  className={`relative flex h-[56px] w-[56px] shrink-0 items-center justify-center overflow-hidden rounded-xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B59B76] cursor-pointer sm:h-[68px] sm:w-[68px] lg:h-[108px] lg:w-[108px] ${
                    isSelected
                      ? "border border-white/60 bg-white/10 shadow-lg backdrop-blur-sm"
                      : "border border-transparent opacity-80 hover:opacity-100 hover:bg-white/5"
                  }`}
                >
                  <Image
                    src={watch.image}
                    alt=""
                    width={84}
                    height={96}
                    className="h-[44px] w-auto object-contain sm:h-[54px] lg:h-[88px]"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Active Showcase */}
          <div
            role="tabpanel"
            aria-label={activeWatch.name}
            className="flex flex-col justify-between pb-0 pt-0 lg:col-span-6 lg:py-16 lg:pl-10"
          >
            {/* Top-Right Counter & Title */}
            <div className="w-[260px] self-end">
              <div className="flex items-center gap-4">
                <p className="shrink-0 text-[16px] font-light tracking-[0.06em] text-white/85">
                  {activeWatch.indexLabel}
                </p>
                <div className="h-px flex-1 bg-white/40" />
              </div>
              <p className="mt-1 text-[16px] font-medium tracking-[0.02em] text-white">
                {activeWatch.name}
              </p>
            </div>

            {/* Active Watch Showcase (cycles Full -> Left -> Right at uniform size) */}
            <div className="relative mx-auto my-4 h-[300px] w-[240px] sm:my-6 sm:h-[360px] sm:w-[288px] lg:h-[480px] lg:w-[384px]">
              {activeViews.map((viewSrc, idx) => (
                <Image
                  key={`${activeWatch.id}-${viewSrc}`}
                  src={viewSrc}
                  alt={idx === 0 ? activeWatch.alt : ""}
                  width={384}
                  height={480}
                  aria-hidden={idx !== 0}
                  sizes="(min-width: 1024px) 384px, 288px"
                  className={`absolute inset-0 h-full w-full object-contain drop-shadow-[0_28px_48px_rgba(0,0,0,0.75)] transition-opacity duration-700 ${
                    idx === viewIndex ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>

            {/* Bottom-Right CTA */}
            <div className="self-end">
              <ArrowCircleButton
                href={activeWatch.href}
                size="lg"
                label={`View ${activeWatch.name}`}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
