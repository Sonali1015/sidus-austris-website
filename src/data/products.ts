export interface ProductSpecRow {
  label: string;
  columns: string[];
}

export interface ProductItem {
  slug: string;
  collection: string;
  name: string;
  subtitle: string;
  price: string;
  swatchColor: string;
  shortDescription: string;
  longDescription: [string, string];
  heroImage: string;
  backdropImage: string;
  nightImage: string;
  showcaseImages?: {
    day: string;
    night: string;
  };
  lifestyleBanner: string;
  galleryImages: [string, string, string];
  additionalGalleryImages?: [string, string];
  editorialStatement: string;
  galleryCaption: string;
  specs: ProductSpecRow[];
}

export const STRAP_SIZES = ["Standard", "Small", "Large"] as const;

const SHARED_SPECS: ProductSpecRow[] = [
  {
    label: "CASE",
    columns: [
      "MATERIAL: STAINLESS STEEL 316L\nLUG TO LUG: 47MM\nLUG WIDTH: 20MM",
      "DIAMETER: 39MM\nTHICKNESS: 13MM (11MM WITHOUT GLASS)",
    ],
  },
  {
    label: "BEZEL",
    columns: ["UNIDIRECTIONAL SAPPHIRE BEZEL", "120 CLICKS"],
  },
  {
    label: "GLASS",
    columns: [
      "DOUBLE DOME SAPPHIRE CRYSTAL",
      "INTERNAL ANTI-REFLECTIVE COATING",
    ],
  },
  {
    label: "DIAL",
    columns: ["TEXTURED FINISH", "SANDWICH DIAL AT 3, 6, 9"],
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    slug: "southern-ocean",
    collection: "Outrider",
    name: "SOUTHERN OCEAN",
    subtitle: "Endless Blue",
    price: "$1,245.00",
    swatchColor: "#14499E",
    shortDescription:
      "Inspired By The Endless Beauty Of The Southern Ocean, This Timepiece Captures The Spirit Of Exploration Through Its Deep-Blue Dial And Refined Stainless-Steel Design.",
    longDescription: [
      "Inspired By The Vast Beauty And Movement Of The Southern Ocean, The Endless Blue Timepiece Captures The Spirit Of Exploration Through Its Distinctive Ocean-Blue Dial. Its Wave-Inspired Texture Reflects The Depth And Motion Of The Sea, While The Carefully Crafted Stainless-Steel Case And Bracelet Create A Refined, Timeless Appearance.",
      "Designed To Balance Elegance With Everyday Versatility, Its Automatic Movement Brings Mechanical Precision To A Distinctive Design. Luminous Hands And Carefully Detailed Hour Markers Enhance Readability, While The Polished And Brushed Metal Finishing Adds Depth And Character.",
    ],
    heroImage: "/images/six-expressions/watch-southern-ocean.png",
    backdropImage: "/images/six-expressions/backdrop-southern-ocean.jpg",
    nightImage: "/images/night-glow/watch-center-night.png",
    showcaseImages: {
      day: "/images/products/southern-ocean-showcase-day.png",
      night: "/images/products/southern-ocean-showcase-night.png",
    },
    lifestyleBanner: "/images/products/southern-ocean-banner.jpg",
    galleryImages: [
      "/images/collection/southern-ocean-hover.jpg",
      "/images/products/southern-ocean-splash.jpg",
      "/images/products/southern-ocean-wrist.jpg",
    ],
    additionalGalleryImages: [
      "/images/products/southern-ocean-gallery-blue-1.jpg",
      "/images/products/southern-ocean-gallery-blue-2.jpg",
    ],
    editorialStatement:
      "INSPIRED BY THE VAST SOUTHERN OCEAN, THIS TIMEPIECE CAPTURES THE BEAUTY OF ENDLESS BLUE HORIZONS WITH PRECISION, ELEGANCE, AND A SPIRIT OF ADVENTURE.",
    galleryCaption:
      "INSPIRED BY OCEAN HORIZONS, CRAFTED FOR TIMELESS ELEGANCE AND ADVENTURE.",
    specs: SHARED_SPECS,
  },
  {
    slug: "midnight-meridian",
    collection: "Outrider",
    name: "MIDNIGHT MERIDIAN",
    subtitle: "Obsidian Night",
    price: "$1,245.00",
    swatchColor: "#18181B",
    shortDescription:
      "Inspired By The Southern Night Sky, Midnight Meridian Pairs A Textured Black Dial With Brushed 316L Stainless Steel For Clarity After Dark.",
    longDescription: [
      "Drawing Inspiration From Clear Starlit Skies Above The Southern Hemisphere, Midnight Meridian Features A Deep Textured Black Dial Engineered For Effortless Legibility. High-Contrast Luminous Indices And Hands Ensure Instant Readability From Dusk Until Dawn.",
      "Housed In A Brushed And Chamfered 316L Stainless-Steel Case With An Integrated Bracelet, Its Automatic Movement Delivers Reliable Mechanical Precision Built For Every Horizon.",
    ],
    heroImage: "/images/six-expressions/watch-midnight-meridian.png",
    backdropImage: "/images/six-expressions/backdrop-midnight-meridian.jpg",
    nightImage: "/images/night-glow/watch-center-night.png",
    showcaseImages: {
      day: "/images/products/midnight-meridian-showcase-day.png",
      night: "/images/products/midnight-meridian-showcase-night.png",
    },
    lifestyleBanner: "/images/products/midnight-meridian-wristshot.png",
    galleryImages: [
      "/images/collection/midnight-meridian-hover.jpg",
      "/images/collection/midnight-meridian.jpg",
      "/images/six-expressions/watch-midnight-meridian-left.png",
    ],
    additionalGalleryImages: [
      "/images/products/midnight-meridian-gallery-1.jpg",
      "/images/products/midnight-meridian-gallery-2.jpg",
    ],
    editorialStatement:
      "SET BY THE SOUTHERN NIGHT SKY, MIDNIGHT MERIDIAN UNITES UNDERSTATED MONOCHROME DEPTH WITH ENDURING MECHANICAL PRECISION.",
    galleryCaption:
      "CRAFTED FOR CLARITY IN DARKNESS AND CONFIDENCE ON EVERY JOURNEY.",
    specs: SHARED_SPECS,
  },
  {
    slug: "outback",
    collection: "Outrider",
    name: "OUTBACK",
    subtitle: "Crimson Earth",
    price: "$1,245.00",
    swatchColor: "#A61C1C",
    shortDescription:
      "Inspired By Australia's Red Centre, Outback Combines A Rich Crimson Textured Dial With Rugged Stainless-Steel Craftsmanship.",
    longDescription: [
      "Evoking The Vast Red Horizons And Ancient Sandstone Ridges Of The Australian Outback, This Timepiece Features A Sculpted Crimson Dial That Catches Light With Subtle Depth And Warmth.",
      "Engineered With A 39mm 316L Stainless-Steel Case, Double Dome Sapphire Crystal, And Automatic Movement, Outback Balances Bold Character With Everyday Durability.",
    ],
    heroImage: "/images/six-expressions/watch-outback.png",
    backdropImage: "/images/six-expressions/backdrop-outback.jpg",
    nightImage: "/images/night-glow/watch-center-night.png",
    showcaseImages: {
      day: "/images/products/outback-showcase-day.png",
      night: "/images/products/outback-showcase-night.png",
    },
    lifestyleBanner: "/images/products/outback-wristshot.png",
    galleryImages: [
      "/images/collection/outback-hover.jpg",
      "/images/collection/outback.jpg",
      "/images/six-expressions/watch-outback-left.png",
    ],
    additionalGalleryImages: [
      "/images/products/outback-gallery-1.jpg",
      "/images/products/outback-gallery-2.jpg",
    ],
    editorialStatement:
      "INSPIRED BY ENDLESS RED HORIZONS, OUTBACK EMBODIES WARMTH, RESILIENCE, AND THE SPIRIT OF EXPLORATION.",
    galleryCaption:
      "BUILT FOR THE OPEN ROAD WITH PRECISION AND TIMELESS CHARACTER.",
    specs: SHARED_SPECS,
  },
  {
    slug: "coastal-sand",
    collection: "Outrider",
    name: "COASTAL SAND",
    subtitle: "Warm Champagne",
    price: "$1,245.00",
    swatchColor: "#C8B89A",
    shortDescription:
      "Inspired By Sunlit Australian Shores, Coastal Sand Features A Sculpted Champagne Dial Framed In Brushed Stainless Steel.",
    longDescription: [
      "Reflecting The Gentle Ripples Of Wind-Swept Coastal Dunes, Coastal Sand Pairs A Warm Champagne Wave-Textured Dial With Crisp Dark Indices For Effortless Daylight Contrast.",
      "Its 39mm Stainless-Steel Case And Seamless Integrated Bracelet Transition Effortlessly From Sunlit Coasts To Evening Occasions.",
    ],
    heroImage: "/images/six-expressions/watch-coastal-sand.png",
    backdropImage: "/images/six-expressions/backdrop-coastal-sand.jpg",
    nightImage: "/images/night-glow/watch-center-night.png",
    showcaseImages: {
      day: "/images/products/coastal-sand-showcase-day.png",
      night: "/images/products/coastal-sand-showcase-night.png",
    },
    lifestyleBanner: "/images/products/coastal-sand-wristshot.png",
    galleryImages: [
      "/images/collection/coastal-sand-hover.jpg",
      "/images/collection/coastal-sand.jpg",
      "/images/six-expressions/watch-coastal-sand-left.png",
    ],
    additionalGalleryImages: [
      "/images/products/coastal-sand-gallery-1.jpg",
      "/images/products/coastal-sand-gallery-2.jpg",
    ],
    editorialStatement:
      "INSPIRED BY SUNLIT SHORES, COASTAL SAND BRINGS WARMTH, BALANCE, AND REFINED SIMPLICITY TO EVERY MOMENT.",
    galleryCaption:
      "DESIGNED FOR EVERYDAY VERSATILITY WITH COASTAL CALM.",
    specs: SHARED_SPECS,
  },
  {
    slug: "reef",
    collection: "Outrider",
    name: "REEF",
    subtitle: "Deep Lagoon",
    price: "$1,245.00",
    swatchColor: "#149188",
    shortDescription:
      "Inspired By Australia's Coral Reefs, Reef Showcases A Vibrant Teal Wave Dial Paired With Precision Steel Finishing.",
    longDescription: [
      "Capturing The Luminous Turquoise Waters Of Australia's Coastal Reefs, This Timepiece Features A Layered Teal Dial With Dynamic Light Play And Crisp Luminous Markers.",
      "Built Around A 316L Stainless-Steel Case With Sapphire Crystal And 120-Click Bezel, Reef Delivers Dependable Performance Above And Below The Surface.",
    ],
    heroImage: "/images/six-expressions/watch-reef.png",
    backdropImage: "/images/six-expressions/backdrop-reef.jpg",
    nightImage: "/images/night-glow/watch-center-night.png",
    showcaseImages: {
      day: "/images/products/reef-showcase-day.png",
      night: "/images/products/reef-showcase-night.png",
    },
    lifestyleBanner: "/images/products/reef-wristshot.png",
    galleryImages: [
      "/images/collection/reef-hover.jpg",
      "/images/collection/reef.jpg",
      "/images/six-expressions/watch-reef-left.png",
    ],
    additionalGalleryImages: [
      "/images/products/reef-gallery-1.jpg",
      "/images/products/reef-gallery-2.jpg",
    ],
    editorialStatement:
      "INSPIRED BY LUMINOUS CORAL WATERS, REEF CAPTURES VIBRANT DEPTH WITH PRECISION ENGINEERING.",
    galleryCaption:
      "CRAFTED FOR EXPLORERS DRAWN TO THE SEA.",
    specs: SHARED_SPECS,
  },
  {
    slug: "aurora",
    collection: "Outrider",
    name: "AURORA",
    subtitle: "Southern Lights",
    price: "$1,245.00",
    swatchColor: "#5B2B78",
    shortDescription:
      "Inspired By The Southern Lights, Aurora Pairs A Deep Violet Sunburst Dial With Brushed Stainless-Steel Craftsmanship.",
    longDescription: [
      "Drawing From The Rare Violet And Emerald Glow Of The Aurora Australis, Aurora Features A Richly Textured Purple Dial That Shifts Gracefully Under Changing Light.",
      "Finished With A Double Dome Sapphire Crystal, Luminous Hands, And An Integrated Steel Bracelet, It Brings Distinctive Character To Automatic Watchmaking.",
    ],
    heroImage: "/images/six-expressions/watch-aurora.png",
    backdropImage: "/images/six-expressions/backdrop-aurora.jpg",
    nightImage: "/images/night-glow/watch-center-night.png",
    showcaseImages: {
      day: "/images/products/aurora-showcase-day.png",
      night: "/images/products/aurora-showcase-night.png",
    },
    lifestyleBanner: "/images/products/aurora-wristshot.png",
    galleryImages: [
      "/images/collection/alpine-frost-hover.jpg",
      "/images/collection/alpine-frost.jpg",
      "/images/six-expressions/watch-aurora-left.png",
    ],
    additionalGalleryImages: [
      "/images/products/aurora-gallery-1.jpg",
      "/images/products/aurora-gallery-2.jpg",
    ],
    editorialStatement:
      "INSPIRED BY THE SOUTHERN LIGHTS, AURORA UNITES RARE ATMOSPHERIC COLOR WITH TIMELESS MECHANICAL CRAFT.",
    galleryCaption:
      "A DISTINCTIVE EXPRESSION FOR THOSE WHO SEEK THE EXTRAORDINARY.",
    specs: SHARED_SPECS,
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}
