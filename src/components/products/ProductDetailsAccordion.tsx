"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { ProductSpecRow } from "@/data/products";

interface ProductDetailsAccordionProps {
  longDescription: [string, string];
  specs: ProductSpecRow[];
}

export function ProductDetailsAccordion({
  longDescription,
  specs,
}: ProductDetailsAccordionProps) {
  const [openSection, setOpenSection] = useState<
    "description" | "specifications" | null
  >("description");

  const toggle = (section: "description" | "specifications") => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  return (
    <section
      aria-label="Product details and specifications"
      className="bg-black py-16 lg:py-24"
    >
      <Container>
        <div className="divide-y divide-white/15 border-y border-white/15">
          {/* Description Accordion */}
          <div>
            <button
              type="button"
              aria-expanded={openSection === "description"}
              aria-controls="product-description-panel"
              onClick={() => toggle("description")}
              className="flex w-full items-center justify-between py-7 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold cursor-pointer"
            >
              <h2 className="font-serif text-[28px] font-semibold uppercase tracking-[0.02em] text-white lg:text-[32px]">
                DESCRIPTION
              </h2>
              <ChevronDown
                className={`h-5 w-5 text-white/75 transition-transform duration-300 ${
                  openSection === "description" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {openSection === "description" && (
              <div
                id="product-description-panel"
                className="grid grid-cols-1 gap-6 pb-9 lg:grid-cols-12"
              >
                <div className="space-y-5 lg:col-span-8 lg:col-start-5">
                  {longDescription.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="max-w-[740px] font-sans text-[14px] font-light leading-[26px] text-white/75"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Specifications Accordion */}
          <div>
            <button
              type="button"
              aria-expanded={openSection === "specifications"}
              aria-controls="product-specifications-panel"
              onClick={() => toggle("specifications")}
              className="flex w-full items-center justify-between py-7 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold cursor-pointer"
            >
              <h2 className="font-serif text-[28px] font-semibold uppercase tracking-[0.02em] text-white lg:text-[32px]">
                SPECIFICATIONS
              </h2>
              <ChevronDown
                className={`h-5 w-5 text-white/75 transition-transform duration-300 ${
                  openSection === "specifications" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {openSection === "specifications" && (
              <div
                id="product-specifications-panel"
                className="grid grid-cols-1 pb-9 lg:grid-cols-12"
              >
                <div className="divide-y divide-white/15 border-t border-white/15 lg:col-span-8 lg:col-start-5">
                  {specs.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 gap-4 py-5 sm:grid-cols-12"
                    >
                      <p className="font-sans text-[14px] font-semibold uppercase tracking-[0.04em] text-white sm:col-span-3">
                        {row.label}
                      </p>
                      <div className="grid grid-cols-1 gap-4 sm:col-span-9 sm:grid-cols-2">
                        {row.columns.map((col, colIdx) => (
                          <p
                            key={colIdx}
                            className="whitespace-pre-line font-sans text-[11.5px] font-light uppercase leading-[20px] tracking-[0.04em] text-white/70"
                          >
                            {col}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
