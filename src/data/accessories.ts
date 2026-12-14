export interface AccessoryItem {
  slug: string;
  name: string;
  price: string;
  image: string;
  alt: string;
}

export const ACCESSORIES: AccessoryItem[] = [
  {
    slug: "leather-watch-strap",
    name: "Leather Watch Strap",
    price: "Rs. 2,500",
    image: "/images/accessories/leather-watch-strap.jpg",
    alt: "Black replacement watch strap with a silver clasp",
  },
  {
    slug: "stainless-steel-watch-band",
    name: "Stainless Steel Watch Band",
    price: "Rs. 3,500",
    image: "/images/accessories/stainless-steel-watch-band.jpg",
    alt: "Silver and black stainless-steel watch bands",
  },
  {
    slug: "silicone-watch-strap",
    name: "Silicone Watch Strap",
    price: "Rs. 1,800",
    image: "/images/accessories/silicone-watch-strap.jpg",
    alt: "Black silicone replacement watch strap with a buckle",
  },
  {
    slug: "watch-box-organizer",
    name: "Watch Box Organizer",
    price: "Rs. 4,500",
    image: "/images/accessories/watch-box-organizer.jpg",
    alt: "Open watch box organizer with padded storage compartments",
  },
  {
    slug: "watch-winder",
    name: "Watch Winder",
    price: "Rs. 8,500",
    image: "/images/accessories/watch-winder.jpg",
    alt: "Close-up of a stainless-steel watch band",
  },
  {
    slug: "watch-repair-tool-kit",
    name: "Watch Repair Tool Kit",
    price: "Rs. 2,000",
    image: "/images/accessories/watch-repair-tool-kit.jpg",
    alt: "Stainless-steel watch band arranged in a curved shape",
  },
];
