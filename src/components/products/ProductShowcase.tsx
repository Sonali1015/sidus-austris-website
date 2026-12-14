"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PRODUCTS, STRAP_SIZES, type ProductItem } from "@/data/products";

interface ProductShowcaseProps {
  product: ProductItem;
  onProductChange: (product: ProductItem) => void;
}

export function ProductShowcase({
  product,
  onProductChange,
}: ProductShowcaseProps) {
  const [isDay, setIsDay] = useState(true);
  const [strapSize, setStrapSize] =
    useState<(typeof STRAP_SIZES)[number]>("Standard");
  const [added, setAdded] = useState(false);

  const compositeShowcaseImage = isDay
    ? product.showcaseImages?.day
    : product.showcaseImages?.night;
  const hasCompositeShowcase = compositeShowcaseImage !== undefined;

  const selectProduct = (nextProduct: ProductItem) => {
    if (nextProduct.slug === product.slug) {
      return;
    }

    onProductChange(nextProduct);
    setAdded(false);
  };

  const toggleDayNight = () => {
    setIsDay((prev) => !prev);
  };

  const handleAddToCart = () => {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2500);
  };

  return (
    <section
      aria-label={`${product.name} product overview`}
      className="relative w-full overflow-hidden bg-[#061322] py-12 lg:py-16"
    >
      {/* Full-Bleed Background Image */}
      <Image
        src={compositeShowcaseImage ?? product.backdropImage}
        alt=""
        fill
        priority
        sizes="100vw"
        className={`object-cover ${
          hasCompositeShowcase
            ? "hidden object-[25%_center] lg:block"
            : "object-center"
        }`}
      />
      {hasCompositeShowcase && (
        <Image
          src={product.backdropImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center lg:hidden"
        />
      )}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/35 ${
          hasCompositeShowcase ? "lg:hidden" : ""
        }`}
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-t from-black/75 via-black/60 to-black/65 ${
          isDay ? "opacity-0" : "opacity-100"
        } ${hasCompositeShowcase ? "lg:hidden" : ""}`}
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Visual Stage */}
          <div className="relative flex min-h-[420px] items-center justify-center lg:col-span-6 lg:min-h-[580px]">
            {/* Day / Night Pill Toggle */}
            <button
              type="button"
              aria-pressed={!isDay}
              onClick={toggleDayNight}
              className="absolute left-0 top-0 z-20 inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/55 px-3.5 py-1.5 text-[11px] font-normal text-white backdrop-blur-sm transition-colors hover:border-white/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold cursor-pointer"
            >
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${isDay ? "bg-white" : "bg-brand-gold"
                  }`}
              />
              <span>{isDay ? "Day" : "Night"}</span>
            </button>

            <div
              className={`relative h-[360px] w-[288px] lg:h-[480px] lg:w-[384px] ${
                hasCompositeShowcase ? "lg:hidden" : ""
              }`}
            >
              <Image
                src={
                  isDay
                    ? product.heroImage
                    : product.nightImage
                }
                alt={`${product.collection} ${product.name} timepiece`}
                fill
                priority
                sizes="(min-width: 1024px) 384px, 288px"
                className="object-contain drop-shadow-[0_28px_48px_rgba(0,0,0,0.75)]"
              />
            </div>
          </div>

          {/* Right Floating Black Details Card */}
          <div className="lg:col-span-6">
            <div className="bg-black p-8 shadow-[0_24px_60px_rgba(0,0,0,0.75)] lg:p-12">
              <div>
                <span className="inline-block border border-white/30 px-4 py-1 font-sans text-[12px] font-normal tracking-[0.04em] text-white/90">
                  {product.collection}
                </span>

                <h1 className="mt-5 font-serif text-[34px] font-semibold uppercase leading-[1.1] tracking-[0.02em] text-white lg:text-[42px]">
                  {product.name}
                </h1>
                <p className="mt-1 font-sans text-[13px] font-light text-white/65">
                  {product.subtitle}
                </p>

                <p className="mt-5 font-sans text-[32px] font-medium tracking-[0.01em] text-white">
                  {product.price}
                </p>

                {/* Color Swatches */}
                <div className="mt-6">
                  <p className="font-sans text-[12px] font-normal text-white/75">
                    Color
                  </p>
                  <div className="mt-2.5 flex items-center gap-3">
                    {PRODUCTS.map((item) => {
                      const isActive = item.slug === product.slug;
                      return (
                        <button
                          key={item.slug}
                          type="button"
                          aria-label={`Select ${item.name} color`}
                          aria-pressed={isActive}
                          onClick={() => selectProduct(item)}
                          style={{ backgroundColor: item.swatchColor }}
                          className={`h-6 w-6 rounded-full transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold cursor-pointer ${
                            isActive
                              ? "ring-2 ring-white ring-offset-2 ring-offset-black"
                              : "opacity-80 hover:opacity-100"
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Strap Size Selector */}
              <div className="mt-7">
                <p className="font-sans text-[12px] font-normal text-white/75">
                  Choose Your Strap Size
                </p>
                <div
                  role="radiogroup"
                  aria-label="Strap size"
                  className="mt-2.5 flex items-center gap-3"
                >
                  {STRAP_SIZES.map((size) => {
                    const isSelected = strapSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setStrapSize(size)}
                        className={`border px-4 py-1.5 font-sans text-[12px] font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold cursor-pointer ${isSelected
                          ? "border-white bg-white/10 text-white"
                          : "border-white/25 text-white/75 hover:border-white/60 hover:text-white"
                          }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Short Description */}
              <div className="mt-7">
                <p className="font-sans text-[12px] font-medium text-white">
                  Description
                </p>
                <p className="mt-2 font-sans text-[12.5px] font-light leading-[1.7] text-white/75">
                  {product.shortDescription}
                </p>
              </div>

              {/* Add to Cart */}
              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="w-full bg-brand-gold py-3.5 font-sans text-[13px] font-semibold uppercase tracking-[0.1em] text-surface-card transition-colors duration-200 hover:bg-brand-gold-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold cursor-pointer"
                >
                  {added ? "ADDED TO BAG" : "ADD TO CART"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
