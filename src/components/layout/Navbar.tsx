"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Search, ShoppingBag, User } from "lucide-react";
import {
  CURRENCIES,
  NAV_EXPLORE_LINKS,
  NAV_SUPPORT_LINKS,
} from "@/data/home";
import { BrandLogo } from "@/components/ui/BrandLogo";

type OpenMenu = "explore" | "support" | "currency" | null;

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [currency, setCurrency] = useState<(typeof CURRENCIES)[number]>("CAD/$");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleMenu = (menu: Exclude<OpenMenu, null>) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  return (
    <header
      ref={navRef}
      className="relative z-30 flex h-[74px] w-full items-stretch bg-black  border-white/10"
    >
      {/* Left Black Navigation Area */}
      <div className="flex flex-1 items-center gap-12 pl-10 pr-6 lg:pl-22 lg:pr-20">
        <BrandLogo variant="header" />

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8"
        >
          {/* Explore Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === "explore"}
              aria-haspopup="menu"
              onClick={() => toggleMenu("explore")}
              className="inline-flex items-center gap-1.5 font-sans text-[16px] font-semibold uppercase tracking-[0.04em] text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b89f7a] cursor-pointer"
            >
              <span>EXPLORE</span>
              <ChevronDown
                className={`h-4 w-4 stroke-[2.25] transition-transform duration-200 ${openMenu === "explore" ? "rotate-180" : ""
                  }`}
                aria-hidden="true"
              />
            </button>
            {openMenu === "explore" && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-5 w-48 border border-white/15 bg-[#0C0D0E]/95 py-2 backdrop-blur-md shadow-xl"
              >
                {NAV_EXPLORE_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setOpenMenu(null)}
                    className="block px-4 py-2 font-sans text-[14px] font-medium text-white/85 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Our Story */}
          <Link
            href="#brand-purpose"
            className="font-sans text-[16px] font-semibold uppercase tracking-[0.04em] text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b89f7a]"
          >
            OUR STORY
          </Link>

          {/* Support Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === "support"}
              aria-haspopup="menu"
              onClick={() => toggleMenu("support")}
              className="inline-flex items-center gap-1.5 font-sans text-[16px] font-semibold uppercase tracking-[0.04em] text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b89f7a] cursor-pointer"
            >
              <span>SUPPORT</span>
              <ChevronDown
                className={`h-4 w-4 stroke-[2.25] transition-transform duration-200 ${openMenu === "support" ? "rotate-180" : ""
                  }`}
                aria-hidden="true"
              />
            </button>
            {openMenu === "support" && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-5 w-48 border border-white/15 bg-[#0C0D0E]/95 py-2 backdrop-blur-md shadow-xl"
              >
                {NAV_SUPPORT_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setOpenMenu(null)}
                    className="block px-4 py-2 font-sans text-[14px] font-medium text-white/85 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>
      </div>

      {/* Right Asymmetrical Trapezoid Section (#b89f7a) */}
      <div className="relative flex h-full w-[416px] shrink-0 items-center">
        {/* Clipped Trapezoid Background Layer (isolated so dropdowns are never clipped) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#b89f7a]"
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 44px 100%)",
          }}
        />

        {/* Controls Aligned & Equally Distributed Inside the 416px Trapezoid Shape */}
        <div className="relative z-10 flex h-full w-full items-center justify-between pl-16 pr-10 lg:pr-12">
          <div className="relative">
            <button
              type="button"
              aria-label={`Select currency, current ${currency}`}
              aria-expanded={openMenu === "currency"}
              aria-haspopup="listbox"
              onClick={() => toggleMenu("currency")}
              className="inline-flex items-center gap-1.5 font-sans text-[16px] font-semibold tracking-[0.02em] text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
            >
              <span>{currency}</span>
              <ChevronDown
                className={`h-4 w-4 stroke-[2.25] transition-transform duration-200 ${openMenu === "currency" ? "rotate-180" : ""
                  }`}
                aria-hidden="true"
              />
            </button>
            {openMenu === "currency" && (
              <div
                role="listbox"
                aria-label="Currency"
                className="absolute right-0 top-full mt-5 w-28 border border-white/15 bg-[#0C0D0E]/95 py-1.5 backdrop-blur-md shadow-xl"
              >
                {CURRENCIES.map((option) => (
                  <button
                    key={option}
                    type="button"
                    role="option"
                    aria-selected={currency === option}
                    onClick={() => {
                      setCurrency(option);
                      setOpenMenu(null);
                    }}
                    className={`block w-full px-3.5 py-1.5 text-left font-sans text-[14px] font-medium transition-colors cursor-pointer ${currency === option
                      ? "bg-white/10 text-white"
                      : "text-white/75 hover:bg-white/5 hover:text-white"
                      }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>

          <span
            aria-hidden="true"
            className="h-7 w-px shrink-0 bg-white/45"
          />

          <div className="flex items-center gap-8">
            <button
              type="button"
              aria-label="Search timepieces"
              className="text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
            >
              <Search className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label="Account"
              className="text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
            >
              <User className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label="Shopping bag"
              className="text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
            >
              <ShoppingBag className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
