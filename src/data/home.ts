export interface CollectionWatch {
  id: string;
  name: string;
  image: string;
  alt: string;
  href: string;
}

export interface ExpressionWatch {
  id: string;
  indexLabel: string;
  name: string;
  image: string;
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
    image: "/images/nav/explore-outrider.svg",
    alt: "Outrider watch collection on dark stone",
  },
  {
    label: "Accessories",
    cardTitle: "ACCESSORIES",
    href: "#six-expressions",
    image: "/images/nav/explore-accessories.svg",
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
    image: "/images/collection/midnight-meridian.svg",
    alt: "Sidus Austris Midnight Meridian timepiece with black dial",
    href: "#six-expressions",
  },
  {
    id: "outback",
    name: "Outback",
    image: "/images/collection/outback.svg",
    alt: "Sidus Austris Outback timepiece with crimson red dial",
    href: "#six-expressions",
  },
  {
    id: "southern-ocean",
    name: "Southern Ocean",
    image: "/images/collection/southern-ocean.svg",
    alt: "Sidus Austris Southern Ocean timepiece with cobalt blue dial",
    href: "#six-expressions",
  },
  {
    id: "coastal-sand",
    name: "Coastal Sand",
    image: "/images/collection/coastal-sand.svg",
    alt: "Sidus Austris Coastal Sand timepiece with champagne sand dial",
    href: "#six-expressions",
  },
  {
    id: "aurora-reef",
    name: "Aurora Reef",
    image: "/images/collection/aurora-reef.svg",
    alt: "Sidus Austris Aurora Reef timepiece with deep teal dial",
    href: "#six-expressions",
  },
];

export const SIX_EXPRESSIONS: ExpressionWatch[] = [
  {
    id: "southern-ocean",
    indexLabel: "01/06",
    name: "Southern Ocean",
    image: "/images/six-expressions/watch-southern-ocean.svg",
    alt: "Southern Ocean timepiece cutout",
    href: "#new-collection",
  },
  {
    id: "midnight-meridian",
    indexLabel: "02/06",
    name: "Midnight Meridian",
    image: "/images/six-expressions/watch-midnight-meridian.svg",
    alt: "Midnight Meridian timepiece cutout",
    href: "#new-collection",
  },
  {
    id: "outback",
    indexLabel: "03/06",
    name: "Outback",
    image: "/images/six-expressions/watch-outback.svg",
    alt: "Outback timepiece cutout",
    href: "#new-collection",
  },
  {
    id: "coastal-sand",
    indexLabel: "04/06",
    name: "Coastal Sand",
    image: "/images/six-expressions/watch-coastal-sand.svg",
    alt: "Coastal Sand timepiece cutout",
    href: "#new-collection",
  },
  {
    id: "aurora-reef",
    indexLabel: "05/06",
    name: "Aurora Reef",
    image: "/images/six-expressions/watch-aurora-reef.svg",
    alt: "Aurora Reef timepiece cutout",
    href: "#new-collection",
  },
  {
    id: "alpine-frost",
    indexLabel: "06/06",
    name: "Alpine Frost",
    image: "/images/six-expressions/watch-alpine-frost.svg",
    alt: "Alpine Frost timepiece cutout",
    href: "#new-collection",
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
