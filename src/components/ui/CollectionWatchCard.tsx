import Image from "next/image";
import Link from "next/link";

interface CollectionWatchCardProps {
  name: string;
  image: string;
  hoverImage?: string;
  alt: string;
  hoverAlt?: string;
  href: string;
}

export function CollectionWatchCard({
  name,
  image,
  hoverImage,
  alt,
  hoverAlt,
  href,
}: CollectionWatchCardProps) {
  return (
    <Link
      href={href}
      className="group relative h-[380px] w-[340px] shrink-0 overflow-hidden bg-[#0B0C0E] sm:h-[460px] sm:w-[410px] lg:h-[551px] lg:w-[491px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76]"
    >
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 491px, (min-width: 640px) 410px, 340px"
        className={`object-cover transition-all duration-500 ease-out ${hoverImage
          ? "group-hover:opacity-0 group-focus-visible:opacity-0"
          : "group-hover:scale-[1.03]"
          }`}
      />

      {hoverImage && (
        <Image
          src={hoverImage}
          alt={hoverAlt ?? alt}
          fill
          sizes="(min-width: 1024px) 491px, (min-width: 640px) 410px, 340px"
          className="object-cover opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
      />

      <span className="absolute bottom-7 left-7 z-20 font-serif text-[26px] font-medium leading-[1.15] tracking-[0.01em] text-white lg:text-[32px]">
        {name}
      </span>
    </Link>
  );
}
