import Image from "next/image";
import Link from "next/link";
import { NEW_COLLECTION_ITEMS } from "@/data/home";
import { Container } from "@/components/ui/Container";

export function NewCollectionSection() {
  return (
    <section id="new-collection" className="bg-black py-20 lg:py-24">
      <Container>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-serif text-[32px] font-semibold uppercase tracking-[0.02em] text-white lg:text-[36px]">
            NEW COLLECTION
          </h2>
          <span className="text-[12px] font-light text-white/75">
            Scroll to explore
          </span>
        </div>
      </Container>

      {/* Horizontal Showcase Track aligned to left container edge and extending right */}
      <div
        role="region"
        aria-label="New Collection Timepieces"
        tabIndex={0}
        className="no-scrollbar mt-8 flex gap-6 overflow-x-auto pl-10 pr-10 lg:pl-[max(4rem,calc((100vw-1440px)/2+4rem))] lg:pr-16 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76]"
      >
        {NEW_COLLECTION_ITEMS.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group relative aspect-square w-[380px] shrink-0 overflow-hidden bg-[#0B0C0E] lg:w-[440px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76]"
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
            />
            <span className="absolute bottom-6 left-6 font-serif text-[22px] font-medium tracking-[0.01em] text-white">
              {item.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
