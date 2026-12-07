export interface CollectionWatch {
  id: string;
  name: string;
  image: string;
  hoverImage?: string;
  alt: string;
  hoverAlt?: string;
  href: string;
}

export interface ExpressionWatch {
  id: string;
  indexLabel: string;
  name: string;
  image: string;
  views?: string[];
  backdropImage: string;
  alt: string;
  href: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  timeframe: string;
  avatar: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface NavExploreItem {
  label: string;
  cardTitle: string;
  href: string;
  image: string;
  alt: string;
}

export const NAV_EXPLORE_LINKS: NavExploreItem[] = [
  {
    label: "Outrider",
    cardTitle: "OUTRIDER",
    href: "#new-collection",
    image: "/images/nav/explore-outrider.jpg",
    alt: "Outrider watch collection on dark stone",
  },
  {
    label: "Accessories",
    cardTitle: "ACCESSORIES",
    href: "#six-expressions",
    image: "/images/nav/explore-accessories.png",
    alt: "Sidus Austris watch accessories and bracelets",
  },
];

export const NAV_SUPPORT_LINKS: FooterLink[] = [
  { label: "Contact Us", href: "#newsletter" },
  { label: "FAQs", href: "#footer" },
  { label: "Returns", href: "#footer" },
  { label: "Shipping", href: "#footer" },
  { label: "Instructions", href: "#footer" },
  { label: "Warranty", href: "#footer" },
];

export const CURRENCIES = ["CAD/$", "AUD/$", "USD/$"] as const;

export const NEW_COLLECTION_ITEMS: CollectionWatch[] = [
  {
    id: "midnight-meridian",
    name: "Midnight Meridian",
    image: "/images/collection/midnight-meridian.jpg",
    hoverImage: "/images/collection/midnight-meridian-hover.jpg",
    alt: "Sidus Austris Midnight Meridian timepiece front view with black dial",
    hoverAlt:
      "Sidus Austris Midnight Meridian timepiece angled view showing stainless steel bracelet",
    href: "#six-expressions",
  },
  {
    id: "outback",
    name: "Outback",
    image: "/images/collection/outback.jpg",
    hoverImage: "/images/collection/outback-hover.jpg",
    alt: "Sidus Austris Outback timepiece front view with crimson red dial",
    hoverAlt:
      "Sidus Austris Outback timepiece angled view showing stainless steel bracelet",
    href: "#six-expressions",
  },
  {
    id: "southern-ocean",
    name: "Southern Ocean",
    image: "/images/collection/southern-ocean.jpg",
    hoverImage: "/images/collection/southern-ocean-hover.jpg",
    alt: "Sidus Austris Southern Ocean timepiece front view with cobalt blue dial",
    hoverAlt:
      "Sidus Austris Southern Ocean timepiece angled view showing stainless steel bracelet",
    href: "#six-expressions",
  },
  {
    id: "coastal-sand",
    name: "Coastal Sand",
    image: "/images/collection/coastal-sand.jpg",
    hoverImage: "/images/collection/coastal-sand-hover.jpg",
    alt: "Sidus Austris Coastal Sand timepiece front view with champagne sand dial",
    hoverAlt:
      "Sidus Austris Coastal Sand timepiece angled view showing stainless steel bracelet",
    href: "#six-expressions",
  },
  {
    id: "reef",
    name: "Reef",
    image: "/images/collection/reef.jpg",
    hoverImage: "/images/collection/reef-hover.jpg",
    alt: "Sidus Austris Reef timepiece front view with deep teal dial",
    hoverAlt:
      "Sidus Austris Reef timepiece angled view showing stainless steel bracelet",
    href: "#six-expressions",
  },
  {
    id: "Aurora",
    name: "Aurora",
    image: "/images/collection/alpine-frost.jpg",
    hoverImage: "/images/collection/alpine-frost-hover.jpg",
    alt: "Sidus Austris Aurora timepiece front view with purple aurora dial",
    hoverAlt:
      "Sidus Austris Aurora timepiece angled view showing stainless steel bracelet",
    href: "#six-expressions",
  },
];

export const SIX_EXPRESSIONS: ExpressionWatch[] = [
  {
    id: "southern-ocean",
    indexLabel: "01/06",
    name: "Southern Ocean",
    image: "/images/six-expressions/watch-southern-ocean.png",
    views: [
      "/images/six-expressions/watch-southern-ocean.png",
      "/images/six-expressions/watch-southern-ocean-left.png",
      "/images/six-expressions/watch-southern-ocean-right.png",
    ],
    backdropImage: "/images/six-expressions/backdrop-southern-ocean.jpg",
    alt: "Southern Ocean timepiece cutout",
    href: "/products/southern-ocean",
  },
  {
    id: "midnight-meridian",
    indexLabel: "02/06",
    name: "Midnight Meridian",
    image: "/images/six-expressions/watch-midnight-meridian.png",
    views: [
      "/images/six-expressions/watch-midnight-meridian.png",
      "/images/six-expressions/watch-midnight-meridian-left.png",
      "/images/six-expressions/watch-midnight-meridian-right.png",
    ],
    backdropImage: "/images/six-expressions/backdrop-midnight-meridian.jpg",
    alt: "Midnight Meridian timepiece cutout",
    href: "/products/midnight-meridian",
  },
  {
    id: "outback",
    indexLabel: "03/06",
    name: "Outback",
    image: "/images/six-expressions/watch-outback.png",
    views: [
      "/images/six-expressions/watch-outback.png",
      "/images/six-expressions/watch-outback-left.png",
      "/images/six-expressions/watch-outback-right.png",
    ],
    backdropImage: "/images/six-expressions/backdrop-outback.jpg",
    alt: "Outback timepiece cutout",
    href: "/products/outback",
  },
  {
    id: "coastal-sand",
    indexLabel: "04/06",
    name: "Coastal Sand",
    image: "/images/six-expressions/watch-coastal-sand.png",
    views: [
      "/images/six-expressions/watch-coastal-sand.png",
      "/images/six-expressions/watch-coastal-sand-left.png",
      "/images/six-expressions/watch-coastal-sand-right.png",
    ],
    backdropImage: "/images/six-expressions/backdrop-coastal-sand.jpg",
    alt: "Coastal Sand timepiece cutout",
    href: "/products/coastal-sand",
  },
  {
    id: "reef",
    indexLabel: "05/06",
    name: "Reef",
    image: "/images/six-expressions/watch-reef.png",
    views: [
      "/images/six-expressions/watch-reef.png",
      "/images/six-expressions/watch-reef-left.png",
      "/images/six-expressions/watch-reef-right.png",
    ],
    backdropImage: "/images/six-expressions/backdrop-reef.jpg",
    alt: "Reef timepiece cutout",
    href: "/products/reef",
  },
  {
    id: "aurora",
    indexLabel: "06/06",
    name: "Aurora",
    image: "/images/six-expressions/watch-aurora.png",
    views: [
      "/images/six-expressions/watch-aurora.png",
      "/images/six-expressions/watch-aurora-left.png",
      "/images/six-expressions/watch-aurora-right.png",
    ],
    backdropImage: "/images/six-expressions/backdrop-aurora.jpg",
    alt: "Aurora timepiece cutout",
    href: "/products/aurora",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "thusitha-1",
    quote:
      "ScaleX Digital has blended with our team and company culture showing impeccable results and improvements in sales from the inception. They studied and understood our company and project portfolio classification to create a successful digital marketing platform that is monitored daily.",
    author: "Thusitha Dewmin",
    timeframe: "1 Week Ago",
    avatar: "/images/testimonials/avatar-thusitha.svg",
  },
  {
    id: "navin-1",
    quote:
      "The team became a true extension of our business from day one. They took the time to understand our goals, target audience, and brand identity before implementing a strategy that significantly increased our online visibility, lead generation, and overall sales performance",
    author: "Navin Perera",
    timeframe: "2 Week Ago",
    avatar: "/images/testimonials/avatar-navin.svg",
  },
  {
    id: "tharushi-1",
    quote:
      "Working with this team has been a fantastic experience. Their expertise in SEO, social media marketing, and paid advertising helped us attract the right customers while consistently improving our return on investment. Their proactive communication and attention to detail truly set them apart",
    author: "Tharushi Jewwanthi",
    timeframe: "2 Month Ago",
    avatar: "/images/testimonials/avatar-tharushi.svg",
  },
  {
    id: "thusitha-2",
    quote:
      "Their digital marketing strategy completely transformed our online presence. From website optimization to targeted campaigns, every step was carefully planned and monitored. We have seen remarkable growth in website traffic, customer engagement, and qualified leads within just a few months",
    author: "Thusitha Dewmin",
    timeframe: "1 Week Ago",
    avatar: "/images/testimonials/avatar-thusitha.svg",
  },
];

export const FOOTER_EXPLORE_LINKS: FooterLink[] = [
  { label: "Outrider", href: "#new-collection" },
  { label: "Accessories", href: "#six-expressions" },
];

export const FOOTER_SUPPORT_COLUMNS: FooterLink[][] = [
  [
    { label: "Contact Us", href: "#newsletter" },
    { label: "FAQs", href: "#footer" },
  ],
  [
    { label: "Returns", href: "#footer" },
    { label: "Shipping", href: "#footer" },
  ],
  [
    { label: "Instructions", href: "#footer" },
    { label: "Warranty", href: "#footer" },
  ],
];
