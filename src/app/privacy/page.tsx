import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Container } from "@/components/ui/Container";
import { POLICY_SECTIONS } from "@/data/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy | Sidus Austris",
  description:
    "Learn how Sidus Austris handles personal information, payments, cookies, and links to third-party websites.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <Navbar />

      <main className="flex-1">
        <section
          aria-label="Privacy Policy"
          className="relative h-[360px] w-full overflow-hidden bg-[#080A0D] sm:h-[420px] lg:h-[500px]"
        >
          <Image
            src="/images/privacy/privacy-hero.jpg"
            alt="Warmly lit wristwatch on a dark surface"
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
            <h1 className="font-serif text-[clamp(32px,9vw,44px)] font-medium uppercase leading-none tracking-[0.04em] text-white sm:text-[44px] lg:text-[56px]">
              Privacy Policy
            </h1>
          </Container>
        </section>

        <section
          aria-labelledby="privacy-intro-heading"
          className="bg-black py-14 sm:py-20 lg:py-28"
        >
          <Container>
            <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <h2
                  id="privacy-intro-heading"
                  className="mt-4 font-serif text-[clamp(28px,8vw,40px)] font-semibold uppercase leading-[1.12] tracking-[0.01em] text-white lg:text-[40px]"
                >
                  Your privacy matters
                </h2>
                <p className="mt-5 max-w-[420px] font-sans text-[15px] font-light leading-[1.75] text-white/75">
                  We value the trust you place in SIDUS AUSTRIS. This policy
                  outlines how information is handled when you explore our
                  website and shop our timepieces.
                </p>
              </div>

              <ol className="lg:col-span-8">
                {POLICY_SECTIONS.map((section, index) => (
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
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
