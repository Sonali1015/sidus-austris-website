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
      className="bg-transparent px-0 pt-40 pb-14 lg:pt-42 lg:pb-32"
    >
      <Container>
        <div className="mx-auto max-w-[740px] text-center">
          <h2
            id="newsletter-heading"
            className="font-serif text-[40px] font-semibold uppercase tracking-[0.02em] text-white lg:text-[40px]"
          >
            STAY INSPIRED. STAY UPDATED.
          </h2>
          <p className="mx-auto mt-2.5 max-w-[540px] text-[16px] font-light leading-[1.65] text-white/75">
            Subscribe To Our Newsletter To Receive The Latest Updates, Insights,
            Tips, And Exclusive Offers Straight To Your Inbox.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-7 flex max-w-[400px] items-center rounded-full bg-white p-1 pl-5 shadow-sm"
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
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-gold text-surface-card transition-colors hover:bg-brand-gold-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface-card cursor-pointer"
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
