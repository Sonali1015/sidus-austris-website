"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { AccessoryItem } from "@/data/accessories";

interface AccessoriesCatalogProps {
  accessories: AccessoryItem[];
}

type SortOrder = "featured" | "name-ascending" | "name-descending";

export function AccessoriesCatalog({
  accessories,
}: AccessoriesCatalogProps) {
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("featured");

  const visibleAccessories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const matchingAccessories = accessories.filter((accessory) =>
      accessory.name.toLowerCase().includes(normalizedQuery),
    );

    if (sortOrder === "name-ascending") {
      return matchingAccessories.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortOrder === "name-descending") {
      return matchingAccessories.sort((a, b) => b.name.localeCompare(a.name));
    }

    return matchingAccessories;
  }, [accessories, query, sortOrder]);

  return (
    <section
      id="accessories"
      aria-labelledby="accessories-list-heading"
      className="bg-black py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="flex flex-col gap-8 border-b border-white/15 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="accessories-list-heading"
              className="font-serif text-[32px] font-medium uppercase leading-tight tracking-[0.04em] text-white sm:text-[38px]"
            >
              Shop Accessories
            </h2>
            <p className="mt-2 font-sans text-[13px] font-light text-white/60" aria-live="polite">
              {visibleAccessories.length}{" "}
              {visibleAccessories.length === 1 ? "accessory" : "accessories"}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative block sm:w-[250px]">
              <span className="sr-only">Search accessories</span>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search accessories"
                className="h-11 w-full border border-white/20 bg-white/[0.03] pl-11 pr-4 font-sans text-[12px] text-white outline-none transition-colors placeholder:text-white/45 focus:border-brand-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
              />
            </label>

            <label className="flex h-11 items-center gap-3 border border-white/20 bg-white/[0.03] px-4 font-sans text-[11px] text-white/60 focus-within:border-brand-gold sm:w-[210px]">
              <span className="shrink-0">Sort by</span>
              <select
                value={sortOrder}
                onChange={(event) => {
                  const value = event.target.value;
                  if (
                    value === "featured" ||
                    value === "name-ascending" ||
                    value === "name-descending"
                  ) {
                    setSortOrder(value);
                  }
                }}
                className="min-w-0 flex-1 cursor-pointer appearance-none bg-transparent text-[12px] text-white outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
                aria-label="Sort accessories"
              >
                <option className="bg-black" value="featured">
                  Featured
                </option>
                <option className="bg-black" value="name-ascending">
                  Name: A to Z
                </option>
                <option className="bg-black" value="name-descending">
                  Name: Z to A
                </option>
              </select>
            </label>
          </div>
        </div>

        {visibleAccessories.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-16">
            {visibleAccessories.map((accessory) => (
              <article key={accessory.slug} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#0B0C0E]">
                  <Image
                    src={accessory.image}
                    alt={accessory.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  <span className="absolute left-4 top-4 border border-white/35 bg-black/50 px-3 py-1.5 font-sans text-[9px] font-medium uppercase tracking-[0.14em] text-white/90 backdrop-blur-sm">
                    Accessories
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 pt-4">
                  <h3 className="font-serif text-[23px] font-medium leading-tight text-white">
                    {accessory.name}
                  </h3>
                  <span className="shrink-0 pt-1 font-sans text-[16px] font-normal text-white/80">
                    {accessory.price}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center" role="status">
            <p className="font-serif text-[26px] text-white">
              No accessories found
            </p>
            <p className="mt-2 font-sans text-[13px] font-light text-white/60">
              Try a different name or clear your search.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-6 border-b border-brand-gold pb-1 font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
            >
              Clear search
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
