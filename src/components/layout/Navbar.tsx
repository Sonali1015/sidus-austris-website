"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { CURRENCIES, NAV_EXPLORE_LINKS, NAV_SUPPORT_LINKS } from "@/data/home";
import { BrandLogo } from "@/components/ui/BrandLogo";

type OpenMenu = "explore" | "support" | "currency" | "mobile" | null;

interface NavArrowLinkListProps {
  eyebrow: string;
  links: { label: string; href: string }[];
  listClassName: string;
  hoveredItem?: string | null;
  onHoverItem?: (label: string | null) => void;
  onSelect: () => void;
}

function NavArrowLinkList({
  eyebrow,
  links,
  listClassName,
  hoveredItem = null,
  onHoverItem,
  onSelect,
}: NavArrowLinkListProps) {
  return (
    <>
      <p className="font-sans text-[12.5px] font-normal uppercase tracking-[0.06em] text-[#7E7C76]">
        {eyebrow}
      </p>
      <ul className={`flex flex-col ${listClassName}`}>
        {links.map((item) => {
          const isHighlighted = hoveredItem === item.label;
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={onSelect}
                onMouseEnter={() => onHoverItem?.(item.label)}
                onMouseLeave={() => onHoverItem?.(null)}
                onFocus={() => onHoverItem?.(item.label)}
                onBlur={() => onHoverItem?.(null)}
                className={`group flex items-center justify-between font-sans text-[15px] font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76] ${
                  isHighlighted
                    ? "text-white"
                    : "text-white/90 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                <ArrowRight
                  className={`h-4 w-4 stroke-[1.5] text-white/85 transition-transform duration-200 ${
                    isHighlighted
                      ? "translate-x-1 text-white"
                      : "group-hover:translate-x-1 group-hover:text-white"
                  }`}
                  aria-hidden="true"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [hoveredExplore, setHoveredExplore] = useState<string | null>(null);
  const [currency, setCurrency] =
    useState<(typeof CURRENCIES)[number]>("CAD/$");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
        setHoveredExplore(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setHoveredExplore(null);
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
    setHoveredExplore(null);
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const closeMenus = () => {
    setOpenMenu(null);
    setHoveredExplore(null);
  };

  return (
    <header
      ref={navRef}
      className="relative z-30 h-[88px] w-full border-white/10 bg-black"
    >
      <div className="relative flex h-full flex-col xl:hidden">
        <div className="relative flex h-7 shrink-0 justify-end bg-[#b89f7a]">
          <button
            type="button"
            aria-label={`Select currency, current ${currency}`}
            aria-expanded={openMenu === "currency"}
            aria-haspopup="listbox"
            onClick={() => toggleMenu("currency")}
            className="relative z-10 inline-flex h-7 w-[76px] items-center justify-center gap-1 font-sans text-[12px] font-semibold tracking-[0.02em] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
          >
            <span>{currency}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 stroke-[2.25] transition-transform duration-200 ${
                openMenu === "currency" ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
          {openMenu === "currency" && (
            <div
              role="listbox"
              aria-label="Currency"
              className="absolute right-0 top-full z-50 w-[min(320px,calc(100vw-2rem))] bg-black px-5 py-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
            >
              <p className="font-sans text-[12px] font-normal uppercase tracking-[0.06em] text-[#7E7C76]">
                SELECT CURRENCY
              </p>
              <ul className="mt-3 flex flex-col gap-1">
                {CURRENCIES.map((option) => (
                  <li key={option}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={currency === option}
                      onClick={() => {
                        setCurrency(option);
                        setOpenMenu(null);
                      }}
                      className={`flex min-h-11 w-full items-center justify-between font-sans text-[14px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B59B76] cursor-pointer ${
                        currency === option
                          ? "text-white"
                          : "text-white/90 hover:text-white"
                      }`}
                    >
                      <span>{option}</span>
                      <ArrowRight
                        className="h-4 w-4 stroke-[1.5] text-white/85"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="relative flex h-[60px] items-center justify-between bg-black px-4">
          <BrandLogo variant="header" />
          <div className="flex items-center">
            <button
              type="button"
              aria-label="Shopping bag"
              className="inline-flex h-10 w-10 items-center justify-center text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b89f7a] cursor-pointer"
            >
              <ShoppingBag className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={
                openMenu === "mobile"
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={openMenu === "mobile"}
              aria-controls="mobile-menu"
              onClick={() => toggleMenu("mobile")}
              className="inline-flex h-10 w-10 items-center justify-center text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b89f7a] cursor-pointer"
            >
              {openMenu === "mobile" ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`absolute inset-x-0 top-full z-40 bg-[#0C0D0E] px-5 py-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] ${
            openMenu === "mobile" ? "block" : "hidden"
          }`}
        >
          <nav
            aria-label="Mobile Navigation"
            className="grid grid-cols-2 gap-8"
          >
            <div>
              <p className="font-sans text-[12px] font-normal uppercase tracking-[0.06em] text-[#7E7C76]">
                EXPLORE
              </p>
              <ul className="mt-4 flex flex-col gap-1">
                {NAV_EXPLORE_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={closeMenus}
                      className="flex min-h-11 items-center font-sans text-[14px] text-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/about"
                    onClick={closeMenus}
                    className="flex min-h-11 items-center font-sans text-[14px] text-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76]"
                  >
                    OUR STORY
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-sans text-[12px] font-normal uppercase tracking-[0.06em] text-[#7E7C76]">
                SUPPORT
              </p>
              <ul className="mt-4 flex flex-col gap-1">
                {NAV_SUPPORT_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={closeMenus}
                      className="flex min-h-11 items-center font-sans text-[14px] text-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>

      <div className="relative hidden h-full w-full items-stretch xl:flex">
        {/* Left Black Navigation Area */}
        <div className="flex min-w-0 flex-1 items-center gap-12 pl-10 pr-6 lg:gap-14 lg:pl-22 lg:pr-20">
          <BrandLogo variant="header" />
        <nav
          aria-label="Primary Navigation"
          className="hidden h-full items-center gap-8 xl:flex"
        >
          {/* Explore Dropdown Trigger */}
          <div>
            <button
              type="button"
              aria-expanded={openMenu === "explore"}
              aria-controls="explore-mega-menu"
              aria-haspopup="true"
              onClick={() => toggleMenu("explore")}
              className="inline-flex items-center gap-1.5 font-sans text-[16px] font-semibold uppercase tracking-[0.04em] text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b89f7a] cursor-pointer"
            >
              <span>EXPLORE</span>
              <ChevronDown
                className={`h-4 w-4 stroke-[2.25] transition-transform duration-200 ${
                  openMenu === "explore" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Our Story */}
          <Link
            href="/about"
            className="font-sans text-[16px] font-semibold uppercase tracking-[0.04em] text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b89f7a]"
          >
            OUR STORY
          </Link>

          {/* Support Dropdown */}
          <div className="relative flex h-full items-center">
            <button
              type="button"
              aria-expanded={openMenu === "support"}
              aria-controls="support-menu"
              aria-haspopup="true"
              onClick={() => toggleMenu("support")}
              className="inline-flex items-center gap-1.5 font-sans text-[16px] font-semibold uppercase tracking-[0.04em] text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b89f7a] cursor-pointer"
            >
              <span>SUPPORT</span>
              <ChevronDown
                className={`h-4 w-4 stroke-[2.25] transition-transform duration-200 ${
                  openMenu === "support" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {openMenu === "support" && (
              <div
                id="support-menu"
                role="region"
                aria-label="Support links"
                className="absolute top-full -left-8 z-40 w-[320px] bg-black px-8 py-10 shadow-[0_24px_60px_rgba(0,0,0,0.65)] lg:-left-11 lg:w-[358px] lg:px-11 lg:py-12"
              >
                <NavArrowLinkList
                  eyebrow="SUPPORT"
                  links={NAV_SUPPORT_LINKS}
                  listClassName="mt-8 gap-5"
                  onSelect={closeMenus}
                />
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
        <div className="relative z-10 flex h-full w-full items-center justify-between pl-8 pr-2 sm:pl-10 sm:pr-4 lg:pl-16 lg:pr-12">
          <div className="relative flex h-full items-center">
            <button
              type="button"
              aria-label={`Select currency, current ${currency}`}
              aria-expanded={openMenu === "currency"}
              aria-haspopup="listbox"
              onClick={() => toggleMenu("currency")}
              className="inline-flex items-center gap-1 font-sans text-[12px] font-semibold tracking-[0.02em] text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer sm:gap-1.5 sm:text-[14px] lg:text-[16px]"
            >
              <span>{currency}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 stroke-[2.25] transition-transform duration-200 sm:h-4 sm:w-4 ${
                  openMenu === "currency" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {openMenu === "currency" && (
              <div
                role="listbox"
                aria-label="Currency"
                className="absolute right-0 top-full z-40 w-[min(320px,calc(100vw-2rem))] bg-black px-5 py-8 sm:left-0 sm:right-auto sm:w-[320px] sm:px-8 sm:py-10"
              >
                <p className="font-sans text-[12.5px] font-normal uppercase tracking-[0.06em] text-[#7E7C76]">
                  SELECT CURRENCY
                </p>
                <ul className="mt-8 flex flex-col gap-5">
                  {CURRENCIES.map((option) => (
                    <li key={option}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={currency === option}
                        onClick={() => {
                          setCurrency(option);
                          setOpenMenu(null);
                        }}
                        className={`group flex w-full items-center justify-between font-sans text-[15px] font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76] cursor-pointer ${
                          currency === option
                            ? "text-white"
                            : "text-white/90 hover:text-white"
                        }`}
                      >
                        <span>{option}</span>
                        <ArrowRight
                          className="h-4 w-4 stroke-[1.5] text-white/85 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <span aria-hidden="true" className="h-7 w-px shrink-0 bg-white/45" />

          <div className="flex items-center gap-1.5 sm:gap-4 lg:gap-8">
            <button
              type="button"
              aria-label="Search timepieces"
              className="text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
            >
              <Search className="h-5 w-5 stroke-[1.75] sm:h-6 sm:w-6" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label="Account"
              className="text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
            >
              <User className="h-5 w-5 stroke-[1.75] sm:h-6 sm:w-6" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label="Shopping bag"
              className="text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
            >
              <ShoppingBag
                className="h-5 w-5 stroke-[1.75] sm:h-6 sm:w-6"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
        </div>

        {/* Explore Mega-Menu Panel */}
        {openMenu === "explore" && (
        <div
          id="explore-mega-menu"
          role="region"
          aria-label="Explore collections"
          className="absolute top-full left-10 right-10 z-40 hidden bg-black px-8 py-12 shadow-[0_24px_60px_rgba(0,0,0,0.65)] lg:block lg:left-[248px] lg:right-auto lg:w-[min(960px,calc(100vw-288px))] lg:px-11 lg:py-15"
        >
          <div className="flex items-stretch gap-10 lg:gap-16">
            {/* Left Navigation Column */}
            <div className="flex w-[220px] shrink-0 flex-col lg:w-[270px]">
              <NavArrowLinkList
                eyebrow="EXPLORE"
                links={NAV_EXPLORE_LINKS}
                listClassName="mt-12 gap-7"
                hoveredItem={hoveredExplore}
                onHoverItem={setHoveredExplore}
                onSelect={closeMenus}
              />
            </div>

            {/* Right Visual Showcase Cards */}
            <div className="grid flex-1 grid-cols-2 gap-5 lg:gap-7">
              {NAV_EXPLORE_LINKS.map((item) => {
                const isHighlighted = hoveredExplore === item.label;
                return (
                  <Link
                    key={item.cardTitle}
                    href={item.href}
                    onClick={closeMenus}
                    onMouseEnter={() => setHoveredExplore(item.label)}
                    onMouseLeave={() => setHoveredExplore(null)}
                    className="group relative aspect-square w-full overflow-hidden bg-[#0B0C0E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76]"
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 280px, 220px"
                      className={`object-cover transition-transform duration-500 ease-out ${
                        isHighlighted
                          ? "scale-[1.03]"
                          : "group-hover:scale-[1.03]"
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 transition-colors duration-300 ${
                        isHighlighted
                          ? "bg-black/20"
                          : "bg-black/30 group-hover:bg-black/20"
                      }`}
                    />
                    <span className="relative z-10 flex h-full w-full items-center justify-center px-4 text-center font-sans text-[15px] font-semibold uppercase tracking-[0.06em] text-white">
                      {item.cardTitle}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
        )}
      </div>
    </header>
  );
}
