import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ProductPageContent } from "@/components/products/ProductPageContent";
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

  return <ProductPageContent key={product.slug} product={product} />;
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
