import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ProductDetailsAccordion } from "@/components/products/ProductDetailsAccordion";
import { ProductShowcase } from "@/components/products/ProductShowcase";
import { Container } from "@/components/ui/Container";
import { getProductBySlug, PRODUCTS } from "@/data/products";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Timepiece Not Found | Sidus Austris" };
  }

  return {
    title: `${product.name} | ${product.collection} | Sidus Austris`,
    description: product.shortDescription,
  };
}

async function ProductContent({
  params,
}: {
  params: PageProps<"/products/[slug]">["params"];
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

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
  ];

  return (
    <>
      <ProductShowcase product={product} />

      <ProductDetailsAccordion
        longDescription={product.longDescription}
        specs={product.specs}
      />

      {/* Full-Width Lifestyle Banner */}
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

      {/* Editorial Statement */}
      <section aria-label="Timepiece story" className="bg-black py-24 lg:py-48">
        <Container>
          <p className="mx-auto max-w-[820px] text-center font-serif text-[26px] font-semibold uppercase leading-[1.3] tracking-[0.02em] text-white lg:text-[34px]">
            {product.editorialStatement}
          </p>
        </Container>
      </section>

      {/* Full-Width 3-Column Gallery (no outer margin) */}
      <section
        aria-label="Timepiece gallery"
        className="w-full bg-black pb-20 lg:pb-24"
      >
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
          {galleryImages.map(({ src, alt }, idx) => (
            <div
              key={idx}
              className="relative aspect-[4/5] w-full overflow-hidden bg-surface-card"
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

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <Navbar />

      <main className="flex-1">
        <Suspense fallback={<div className="min-h-screen bg-black" />}>
          <ProductContent params={params} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
