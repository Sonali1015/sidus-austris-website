import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Container } from "@/components/ui/Container";
import type { SupportPageContent } from "@/data/support";

interface SupportInfoPageProps {
  content: SupportPageContent;
  layout?: "standard" | "warranty";
}

export function SupportInfoPage({
  content,
  layout = "standard",
}: SupportInfoPageProps) {
  const isWarrantyLayout = layout === "warranty";

  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <Navbar />

      <main className="flex-1">
        <section
          aria-label={content.title}
          className="relative h-[360px] w-full overflow-hidden bg-[#080A0D] sm:h-[420px] lg:h-[500px]"
        >
          <Image
            src={content.heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/25"
          />
          <Container className="relative z-10 flex h-full flex-col justify-end pb-12 lg:pb-14">
            <h1 className="font-serif text-[clamp(32px,9vw,44px)] font-medium uppercase leading-[1.08] tracking-[0.04em] text-white sm:text-[44px] sm:leading-none lg:text-[56px]">
              {content.title}
            </h1>
          </Container>
        </section>

        <section
          aria-labelledby="support-page-intro-heading"
          className="bg-black py-14 sm:py-20 lg:py-28"
        >
          <Container>
            {isWarrantyLayout ? (
              <div className="mx-auto max-w-[1040px]">
                <div className="mx-auto max-w-[680px] text-center">
                  <h2
                    id="support-page-intro-heading"
                    className="font-serif text-[clamp(28px,8vw,40px)] font-semibold uppercase leading-[1.12] tracking-[0.01em] text-white lg:text-[40px]"
                  >
                    {content.introHeading}
                  </h2>
                  <p className="mx-auto mt-5 max-w-[560px] font-sans text-[15px] font-light leading-[1.75] text-white/75">
                    {content.intro}
                  </p>
                </div>

                <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-16 lg:gap-6">
                  {content.sections.map((section, index) => (
                    <article
                      key={section.title}
                      className="border border-white/15 bg-[#0C0D0E] p-6 sm:p-8"
                    >
                      <span
                        aria-hidden="true"
                        className="font-serif text-[18px] font-medium text-brand-gold"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-4 font-sans text-[16px] font-medium leading-[1.5] text-white">
                        {section.title}
                      </h3>
                      {section.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="mt-3 font-sans text-[14px] font-light leading-[1.8] text-white/70"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </article>
                  ))}
                </div>

                <div className="mt-10 text-center">
                  <Link
                    href="/contact"
                    className="inline-flex min-h-11 items-center border-b border-brand-gold font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
                  >
                    Contact our team
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-4">
                  <h2
                    id="support-page-intro-heading"
                    className="mt-4 font-serif text-[clamp(28px,8vw,40px)] font-semibold uppercase leading-[1.12] tracking-[0.01em] text-white lg:text-[40px]"
                  >
                    {content.introHeading}
                  </h2>
                  <p className="mt-5 max-w-[420px] font-sans text-[15px] font-light leading-[1.75] text-white/75">
                    {content.intro}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-6 inline-flex min-h-11 items-center border-b border-brand-gold font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
                  >
                    Contact our team
                  </Link>
                </div>

                <ol className="lg:col-span-8">
                  {content.sections.map((section, index) => (
                    <li
                      key={section.title}
                      className="grid grid-cols-[28px_minmax(0,1fr)] gap-x-3 border-t border-white/15 py-5 last:border-b sm:grid-cols-[36px_minmax(0,1fr)] sm:gap-x-4 sm:py-6"
                    >
                      <span
                        aria-hidden="true"
                        className="pt-0.5 font-serif text-[18px] font-medium text-brand-gold"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-sans text-[16px] font-medium leading-[1.5] text-white">
                          {section.title}
                        </h3>
                        {section.paragraphs.map((paragraph) => (
                          <p
                            key={paragraph}
                            className="mt-3 max-w-[720px] font-sans text-[14px] font-light leading-[1.8] text-white/70"
                          >
                            {paragraph}
                          </p>
                        ))}
                        {section.bullets && (
                          <ul className="mt-3 list-disc space-y-2 pl-5 font-sans text-[14px] font-light leading-[1.8] text-white/70">
                            {section.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
