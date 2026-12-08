import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/contact/ContactForm";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact Us | Sidus Austris",
  description:
    "Reach out to Sidus Austris for product enquiries, order assistance, or information about our Australian-designed timepieces.",
};

export default function ContactPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero Banner */}
        <section
          aria-label="Contact Us Hero"
          className="relative h-[420px] w-full overflow-hidden bg-[#080A0D] lg:h-[500px] mb"
        >
          <Image
            src="/images/contact/contact-hero.jpg"
            alt="Watchmaker precision tool adjusting a mechanical timepiece movement"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-black/25"
          />
          <Container className="relative z-10 flex h-full flex-col justify-end pb-12 lg:pb-14">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h1 className="font-serif text-[44px] font-medium uppercase leading-none tracking-[0.04em] text-white lg:text-[56px]">
                CONTACT US
              </h1>

              <div className="max-w-[820px] text-left md:text-right">
                <div className="mb-3 h-px w-10 bg-brand-gold md:ml-auto" />
                <p className="font-sans text-[16px] font-light leading-[1.7] text-white/80">
                  We&apos;d love to hear from you. Whether you have questions
                  about our collections, need assistance with an order or simply
                  want to know more about SIDUS AUSTRIS, our team is here to
                  help.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Contact Details & Form */}
        <section
          aria-labelledby="contact-details-heading"
          className="bg-black py-24 lg:py-32"
        >
          <Container>
            <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
              {/* Left Column */}
              <div className="lg:col-span-6">
                <h2
                  id="contact-details-heading"
                  className="max-w-[560px] font-serif text-[32px] font-semibold uppercase leading-[1.15] tracking-[0.01em] text-white lg:text-[40px]"
                >
                  WE ARE ALWAYS READY TO HELP YOU AND ANSWER YOUR QUESTIONS.
                </h2>

                <p className="mt-5 max-w-[440px] font-sans text-[16px] font-light leading-[1.75] text-white/75">
                  Reach Out To Us For Product Enquiries, Order Assistance, Or More
                  Information About Our Timepieces. We&apos;re Here To Make Your
                  Experience With SIDUS AUSTRIS Exceptional.
                </p>

                <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-brand-gold/50">
                  <div className="sm:pr-6">
                    <p className="font-sans text-[16px] font-semibold uppercase tracking-[0.08em] text-white">
                      OUR LOCATION
                    </p>
                    <p className="mt-2 font-sans text-[16px] font-light text-white/75">
                      Melbourne, Australia
                    </p>
                  </div>

                  <div className="sm:px-6">
                    <p className="font-sans text-[16px] font-semibold uppercase tracking-[0.08em] text-white">
                      CALL US
                    </p>
                    <p className="mt-2 font-sans text-[16px] font-light text-white/75">
                      +61 3 9123 4567
                    </p>
                  </div>

                  <div className="sm:pl-6">
                    <p className="font-sans text-[16px] font-semibold uppercase tracking-[0.08em] text-white">
                      EMAIL
                    </p>
                    <p className="mt-2 font-sans text-[16px] font-light text-white/75">
                      Hello@Sidusaustris.Com
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Get In Touch Form */}
              <div className="lg:col-span-6">
                <ContactForm />
              </div>
            </div>
          </Container>
        </section>


      </main>

      <Footer />
    </div>
  );
}
