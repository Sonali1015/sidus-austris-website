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
          className="h-[40px] w-auto object-contain sm:h-[48px] lg:h-[64px]"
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
      <Image
        src="/images/sidus-austris-wordmark.png"
        alt="Sidus Austris"
        width={216}
        height={104}
        className="h-[52px] w-auto object-contain"
      />
    </Link>
  );
}
