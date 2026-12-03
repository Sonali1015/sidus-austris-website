import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ArrowCircleButtonProps {
  href: string;
  label: string;
  className?: string;
}

export function ArrowCircleButton({
  href,
  label,
  className = "",
}: ArrowCircleButtonProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={`group inline-flex h-[62px] w-[62px] items-center justify-center rounded-full bg-[#B59B76] text-[#111111] transition-all duration-300 hover:scale-105 hover:bg-[#C6AD89] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76] ${className}`}
    >
      <ArrowUpRight
        className="h-6 w-6 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}
