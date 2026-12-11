import type { Metadata } from "next";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Sidus Austris",
  description:
    "Find answers to common questions about Sidus Austris timepieces, orders, and customer support.",
};

export default function FAQPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <Navbar />

      <main className="flex-1">
        <section
          aria-label="Frequently Asked Questions"
          className="relative h-[360px] w-full overflow-hidden bg-[#080A0D] sm:h-[420px] lg:h-[500px]"
        >
          <Image
            src="/images/Faq.png"
            alt="Two Sidus Austris stainless steel watches resting on dark stone"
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
              Frequently Asked Questions
            </h1>
          </Container>
        </section>

        <section
          aria-labelledby="faq-heading"
          className="bg-black py-14 sm:py-20 lg:py-28"
        >
          <Container>
            <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <h2
                  id="faq-heading"
                  className="mt-4 font-serif text-[clamp(28px,8vw,40px)] font-semibold uppercase leading-[1.12] tracking-[0.01em] text-white lg:text-[40px]"
                >
                  How can we help?
                </h2>
                <p className="mt-5 max-w-[420px] font-sans text-[15px] font-light leading-[1.75] text-white/75">
                  Find answers to common questions about our timepieces, placing
                  an order, and getting in touch with our team.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="border-t border-white/15">
                  {FAQ_ITEMS.map((item) => (
                    <details
                      key={item.question}
                      open={item.initiallyOpen}
                      className="group border-b border-white/15"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-sans text-[15px] font-medium leading-[1.5] text-white transition-colors hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold sm:gap-6 sm:py-6 sm:text-[16px] [&::-webkit-details-marker]:hidden">
                        <span>{item.question}</span>
                        <ChevronDown
                          className="h-5 w-5 shrink-0 stroke-[1.75] text-brand-gold transition-transform duration-200 group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <p className="max-w-[720px] pb-5 font-sans text-[14px] font-light leading-[1.8] text-white/70 sm:pb-6 sm:pr-8">
                        {item.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
