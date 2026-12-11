"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { TESTIMONIALS } from "@/data/home";
import { Container } from "@/components/ui/Container";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  function showPrevious() {
    setActiveIndex((index) => Math.max(index - 1, 0));
  }

  function showNext() {
    setActiveIndex((index) => Math.min(index + 1, TESTIMONIALS.length - 1));
  }

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-black py-14 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid min-h-0 overflow-hidden lg:min-h-[390px] lg:grid-cols-[minmax(270px,0.9fr)_2fr]">
          <div className="flex flex-col justify-between border-b border-white/10 p-5 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
            <div>
              <p className="mt-5 max-w-[270px] text-[16px] font-light leading-[1.75] text-white/60">
                Real experiences from the people we work with, and the results
                that make a difference.
              </p>
            </div>

            <div className="mt-8 flex gap-3">
              <button
                type="button"
                onClick={showPrevious}
                disabled={activeIndex === 0}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-brand-gold hover:text-brand-gold disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/20 disabled:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNext}
                disabled={activeIndex === TESTIMONIALS.length - 1}
                aria-label="Next testimonial"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-brand-gold hover:text-brand-gold disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/20 disabled:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            role="region"
            aria-label="Customer testimonials"
            aria-live="polite"
            className="min-w-0 overflow-hidden p-5 sm:p-8 lg:p-12"
          >
            <div className="h-full w-full overflow-hidden">
              <div
                className="flex h-full w-full transition-transform duration-500 ease-in-out motion-reduce:transition-none"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {TESTIMONIALS.map((item, index) => (
                  <article
                    key={item.id}
                    aria-label={`Testimonial ${index + 1} of ${TESTIMONIALS.length}`}
                    aria-hidden={index !== activeIndex}
                    className="flex w-full shrink-0 flex-col justify-between pr-1"
                  >
                    <div>
                      <span
                        aria-hidden="true"
                        className="mb-3 block font-serif text-[52px] leading-[0.8] text-brand-gold/60"
                      >
                        &ldquo;
                      </span>
                      <p className="max-w-[980px] font-serif text-[24px] font-medium leading-[1.25] text-white sm:text-[32px] lg:text-[40px]">
                        {item.quote}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center gap-3">
                      <Image
                        src={item.avatar}
                        alt={`Illustrated avatar for ${item.author}`}
                        width={40}
                        height={40}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-[12px] font-medium text-white">
                          {item.author}
                        </p>
                        <p className="mt-0.5 text-[10px] font-light text-white/50">
                          {item.timeframe}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
