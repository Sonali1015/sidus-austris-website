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
        <div className="flex flex-col justify-between gap-12 pb-8 md:flex-row md:items-start md:pb-16">
          {/* Left: Wordmark & Tagline */}
          <div className="mx-auto text-center md:mx-0 md:text-left">
            <BrandLogo variant="footer" />
            <p className="mx-auto mt-6 max-w-[340px] text-[12px] leading-[1.7] text-white/60 md:mx-0 md:max-w-[270px] md:text-[14px]">
              Timepieces Designed In Australia, For Those Who Seek Clarity,
              Purpose And Enduring Quality.
            </p>
          </div>

          {/* Right: Explore & Support Link Columns */}
          <div className="grid w-full grid-cols-[72px_minmax(0,1fr)] gap-5 md:mx-0 md:flex md:w-auto md:max-w-none md:gap-16 lg:gap-24">
            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/45 md:text-[14px]">
                EXPLORE
              </h3>
              <ul className="mt-4 space-y-2">
                {FOOTER_EXPLORE_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="whitespace-nowrap text-[11px] text-white/80 transition-colors hover:text-white md:text-[14px]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/45 md:text-[14px]">
                SUPPORT
              </h3>
              <div className="mt-4 grid grid-cols-3 gap-x-2 gap-y-2 md:gap-x-14 md:gap-y-2.5">
                {FOOTER_SUPPORT_COLUMNS.map((column, colIdx) => (
                  <ul key={colIdx} className="space-y-2">
                    {column.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="whitespace-nowrap text-[11px] text-white/80 transition-colors hover:text-white md:text-[14px]"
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
        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-4 text-center text-[12px] text-white/55 md:flex-row md:items-center md:pt-6 md:text-left md:text-[14px]">
          <p>&copy; 2026 Sidus Austris. All Rights Reserved.</p>
          <Link
            href="/privacy"
            className="text-[11px] transition-colors hover:text-white/85 md:text-[14px]"
          >
            Privacy Policy
          </Link>
        </div>
      </Container>
    </footer>
  );
}
