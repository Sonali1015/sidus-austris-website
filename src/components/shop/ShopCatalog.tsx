"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { ProductItem } from "@/data/products";

interface ShopCatalogProps {
  products: ProductItem[];
}

type SortOrder = "featured" | "name-ascending" | "name-descending";

const PRODUCT_IMAGES: Record<
  ProductItem["slug"],
  { image: string; hoverImage: string; alt: string }
> = {
  "southern-ocean": {
    image: "/images/collection/southern-ocean.jpg",
    hoverImage: "/images/collection/southern-ocean-hover.jpg",
    alt: "Southern Ocean timepiece with a blue dial",
  },
  "midnight-meridian": {
    image: "/images/collection/midnight-meridian.jpg",
    hoverImage: "/images/collection/midnight-meridian-hover.jpg",
    alt: "Midnight Meridian timepiece with a black dial",
  },
  outback: {
    image: "/images/collection/outback.jpg",
    hoverImage: "/images/collection/outback-hover.jpg",
    alt: "Outback timepiece with a crimson dial",
  },
  "coastal-sand": {
    image: "/images/collection/coastal-sand.jpg",
    hoverImage: "/images/collection/coastal-sand-hover.jpg",
    alt: "Coastal Sand timepiece with a champagne dial",
  },
  reef: {
    image: "/images/collection/reef.jpg",
    hoverImage: "/images/collection/reef-hover.jpg",
    alt: "Reef timepiece with a teal dial",
  },
  aurora: {
    image: "/images/collection/alpine-frost.jpg",
    hoverImage: "/images/collection/alpine-frost-hover.jpg",
    alt: "Aurora timepiece with a violet dial",
  },
};

export function ShopCatalog({ products }: ShopCatalogProps) {
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("featured");

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const matchingProducts = products.filter((product) =>
      `${product.name} ${product.collection} ${product.subtitle}`
        .toLowerCase()
        .includes(normalizedQuery),
    );

    if (sortOrder === "name-ascending") {
      return matchingProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortOrder === "name-descending") {
      return matchingProducts.sort((a, b) => b.name.localeCompare(a.name));
    }

    return matchingProducts;
  }, [products, query, sortOrder]);

  return (
    <section
      id="timepieces"
      aria-labelledby="timepieces-heading"
      className="bg-black py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="flex flex-col gap-8 border-b border-white/15 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              className="mt-2 font-sans text-[13px] font-light text-white/60"
              aria-live="polite"
            >
              {visibleProducts.length}{" "}
              {visibleProducts.length === 1 ? "timepiece" : "timepieces"}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative block sm:w-[250px]">
              <span className="sr-only">Search timepieces</span>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search watches"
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
                aria-label="Sort timepieces"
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

        {visibleProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-16">
            {visibleProducts.map((product) => {
              const images = PRODUCT_IMAGES[product.slug];

              return (
                <article key={product.slug} className="group">
                  <Link
                    href={`/products/${product.slug}`}
                    className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
                    aria-label={`View ${product.name} timepiece`}
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#0B0C0E]">
                      <Image
                        src={images.image}
                        alt={images.alt}
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                        className="object-cover transition-opacity duration-500 ease-out group-hover:opacity-0 group-focus-visible:opacity-0"
                      />
                      <Image
                        src={images.hoverImage}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                        aria-hidden="true"
                        className="object-cover opacity-0 transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:opacity-100 group-focus-visible:scale-[1.02] group-focus-visible:opacity-100"
                      />
                      <span className="absolute left-4 top-4 border border-white/35 bg-black/50 px-3 py-1.5 font-sans text-[9px] font-medium uppercase tracking-[0.14em] text-white/90 backdrop-blur-sm">
                        {product.collection}
                      </span>
                      <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-4 pt-4">
                      <div>
                        <h3 className="font-serif text-[23px] font-medium leading-tight text-white transition-colors group-hover:text-brand-gold">
                          {product.name}
                        </h3>
                        <p className="mt-1 font-sans text-[11px] font-light tracking-[0.03em] text-white/55">
                          {product.subtitle}
                        </p>
                      </div>
                      <span className="pt-1 font-sans text-[16px] font-normal text-white/80">
                        {product.price}
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="py-24 text-center" role="status">
            <p className="font-serif text-[26px] text-white">
              No timepieces found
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
