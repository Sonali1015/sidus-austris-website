import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "header" | "footer";
  href?: string;
}

export function BrandLogo({ variant = "header", href = "/" }: BrandLogoProps) {
  const isFooter = variant === "footer";

  if (!isFooter) {
    return (
      <Link
        href={href}
        aria-label="Sidus Austris Home"
        className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b89f7a]"
      >
        <Image
          src="/icons/sidus-austris-logo.png"
          alt="Sidus Austris"
          width={180}
          height={78}
          priority
          className="h-[56px] w-auto object-contain lg:h-[64px]"
        />
      </Link>
    );
  }

  return (
    <Link
      href={href}
      aria-label="Sidus Austris Home"
      className="inline-flex items-center text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b89f7a]"
    >
      <span className="flex flex-col items-center leading-none">
        <span className="font-serif text-[34px] font-medium uppercase tracking-[0.22em]">
          SIDUS
        </span>
        <span className="mt-1.5 font-sans text-[10px] uppercase tracking-[0.28em] text-white/80">
          &bull; AUSTRIS &bull;
        </span>
      </span>
    </Link>
  );
}
