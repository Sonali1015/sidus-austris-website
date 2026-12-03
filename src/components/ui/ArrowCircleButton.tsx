
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ArrowCircleButtonProps {
  href: string;
  label: string;
  size?: "default" | "lg";
  className?: string;
}

export function ArrowCircleButton({
  href,
  label,
  size = "default",
  className = "",
}: ArrowCircleButtonProps) {
  const isLarge = size === "lg";

  return (
    <Link
      href={href}
      aria-label={label}
      className={`group inline-flex items-center justify-center rounded-full bg-[#B59B76] text-white transition-all duration-300 hover:scale-105 hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76] ${isLarge ? "h-[90px] w-[90px]" : "h-[62px] w-[62px]"
        } ${className}`}
    >
      <ArrowUpRight
        className={`transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${isLarge
          ? "h-[49px] w-[49px] stroke-[1.5]"
          : "h-6 w-6 stroke-[1.75]"
          }`}
        aria-hidden="true"
      />
    </Link>
  );
}
