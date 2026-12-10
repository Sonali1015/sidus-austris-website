import { NEW_COLLECTION_ITEMS } from "@/data/home";
import { CollectionWatchCard } from "@/components/ui/CollectionWatchCard";
import { Container } from "@/components/ui/Container";

interface NewCollectionSectionProps {
  productLinks?: boolean;
}

export function NewCollectionSection({
  productLinks = false,
}: NewCollectionSectionProps) {
  return (
    <section id="new-collection" className="bg-black py-20 lg:py-14">
      <Container>
        <div className="flex flex-col gap-[24px]">
          <h2 className="font-serif text-[32px] font-semibold uppercase  text-white lg:text-[40px]">
            COLLECTION
          </h2>
          <span className="self-end text-[20px] font-light text-white/75">
            Scroll to explore
          </span>
        </div>
        {/* Horizontal Showcase Track constrained inside Container margins */}
        <div
          role="region"
          aria-label="New Collection Timepieces"
          tabIndex={0}
          className="no-scrollbar mt-8 flex gap-6 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76]"
        >
          {NEW_COLLECTION_ITEMS.map((item) => (
            <CollectionWatchCard
              key={item.id}
              name={item.name}
              image={item.image}
              hoverImage={item.hoverImage}
              alt={item.alt}
              hoverAlt={item.hoverAlt}
              href={
                productLinks ? `/products/${item.id.toLowerCase()}` : item.href
              }
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
