"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="bg-transparent px-0 pt-28 pb-44 sm:pt-32 sm:pb-14 lg:pt-42 lg:pb-32"
    >
      <Container>
        <div className="mx-auto max-w-[740px] text-center">
          <h2
            id="newsletter-heading"
            className="mx-auto max-w-[620px] font-serif text-[28px] font-semibold uppercase leading-[1.1] tracking-[0.02em] text-white sm:text-[40px]"
          >
            STAY INSPIRED. STAY UPDATED.
          </h2>
          <p className="mx-auto mt-6 max-w-[320px] text-[14px] font-light leading-[1.45] text-white/60 sm:mt-2.5 sm:max-w-[540px] sm:text-[16px] sm:leading-[1.65] sm:text-white/75">
            Subscribe To Our Newsletter To Receive The Latest Updates, Insights,
            Tips, And Exclusive Offers Straight To Your Inbox.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-12 flex h-12 max-w-[288px] items-center rounded-full bg-white p-1 pl-5 shadow-sm sm:mt-7 sm:h-auto sm:max-w-[400px]"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Enter Your Email Address"
              className="flex-1 bg-transparent text-[11.5px] font-normal text-neutral-900 placeholder:text-neutral-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe to newsletter"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold text-white transition-colors hover:bg-brand-gold-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface-card cursor-pointer sm:h-9 sm:w-9"
            >
              <ArrowRight
                className="h-4 w-4 stroke-[1.75]"
                aria-hidden="true"
              />
            </button>
          </form>

          {submitted && (
            <p
              role="status"
              className="mt-3 text-[11.5px] font-normal text-[#DFD1BA]"
            >
              Thank you for subscribing to Sidus Austris updates.
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
