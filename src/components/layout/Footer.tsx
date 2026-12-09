import Link from "next/link";
import { FOOTER_EXPLORE_LINKS, FOOTER_SUPPORT_COLUMNS } from "@/data/home";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer
      id="footer"
      className="bg-[linear-gradient(180deg,#080808_0%,#211D17_45%,#65533B_100%)] pb-7 text-white"
    >
      <NewsletterSection />
      <Container>
        <div className="flex flex-col justify-between gap-12 pb-16 md:flex-row md:items-start">
          {/* Left: Wordmark & Tagline */}
          <div>
            <BrandLogo variant="footer" />
            <p className="mt-6 max-w-[270px] text-[14px] leading-[1.7] text-white/60">
              Timepieces Designed In Australia, For Those Who Seek Clarity,
              Purpose And Enduring Quality.
            </p>
          </div>

          {/* Right: Explore & Support Link Columns */}
          <div className="flex flex-wrap gap-20 lg:gap-24">
            <div>
              <h3 className="text-[14px] font-medium uppercase tracking-[0.14em] text-white/45">
                EXPLORE
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_EXPLORE_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-white/80 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[14px] font-medium uppercase tracking-[0.14em] text-white/45">
                SUPPORT
              </h3>
              <div className="mt-4 grid grid-cols-3 gap-x-14 gap-y-2.5">
                {FOOTER_SUPPORT_COLUMNS.map((column, colIdx) => (
                  <ul key={colIdx} className="space-y-2.5">
                    {column.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-[14px] text-white/80 transition-colors hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-[14px] text-white/55 sm:flex-row sm:items-center">
          <p>&copy; 2026 Sidus Austris. All Rights Reserved.</p>
          <Link
            href="/privacy"
            className="transition-colors hover:text-white/85"
          >
            Privacy Policy
          </Link>
        </div>
      </Container>
    </footer>
  );
}
