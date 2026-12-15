"use client";

import { useState } from "react";
import Image from "next/image";
import { ProductDetailsAccordion } from "@/components/products/ProductDetailsAccordion";
import { ProductShowcase } from "@/components/products/ProductShowcase";
import { Container } from "@/components/ui/Container";
import type { ProductItem } from "@/data/products";

interface ProductPageContentProps {
  product: ProductItem;
}

export function ProductPageContent({
  product: initialProduct,
}: ProductPageContentProps) {
  const [product, setProduct] = useState(initialProduct);

  const galleryImages = [
    { src: product.galleryImages[0], alt: `${product.name} detail view 1` },
    {
      src:
        product.slug === "southern-ocean"
          ? "/images/products/southern-ocean-gallery-middle.png"
          : product.lifestyleBanner,
      alt: `${product.name} worn on wrist`,
    },
    { src: product.galleryImages[1], alt: `${product.name} detail view 2` },
    ...(product.additionalGalleryImages?.map((src, idx) => ({
      src,
      alt: `${product.name} lifestyle view ${idx + 1}`,
    })) ?? []),
  ];

  return (
    <>
      <ProductShowcase product={product} onProductChange={setProduct} />

      <ProductDetailsAccordion
        longDescription={product.longDescription}
        specs={product.specs}
      />

      <section aria-label="Timepiece lifestyle" className="w-full bg-black">
        <div className="relative h-[360px] w-full overflow-hidden lg:h-[520px]">
          <Image
            src={product.lifestyleBanner}
            alt={`${product.name} worn on wrist`}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </section>

      <section aria-label="Timepiece story" className="bg-black py-24 lg:py-48">
        <Container>
          <p className="mx-auto max-w-[820px] text-center font-serif text-[26px] font-semibold uppercase leading-[1.3] tracking-[0.02em] text-white lg:text-[34px]">
            {product.editorialStatement}
          </p>
        </Container>
      </section>

      <section
        aria-label="Timepiece gallery"
        className="w-full bg-black pb-20 lg:pb-24"
      >
        <div
          className="no-scrollbar flex w-full snap-x snap-mandatory gap-4 overflow-x-auto px-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
          tabIndex={0}
          aria-label={`${product.name} image gallery. Scroll horizontally to view more images.`}
        >
          {galleryImages.map(({ src, alt }, idx) => (
            <div
              key={idx}
              className="relative aspect-[4/5] w-[85vw] shrink-0 snap-start overflow-hidden bg-surface-card md:w-[calc((100%-32px)/3)]"
            >
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          ))}
        </div>
        <Container>
          <p className="mt-16 text-center font-sans text-[16px] font-light uppercase tracking-[0.08em] text-white/70">
            {product.galleryCaption}
          </p>
        </Container>
      </section>
    </>
  );
}
