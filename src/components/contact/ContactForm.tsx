"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fullName.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      return;
    }
    setSubmitted(true);
    setFullName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="bg-[#1F1F1F] p-6 sm:p-8 lg:p-12">
      <h2 className="font-serif text-[26px] font-semibold uppercase tracking-[0.02em] text-white sm:text-[28px] lg:text-[40px]">
        GET IN TOUCH
      </h2>
      <p className="mt-2.5 max-w-[400px] font-sans text-[16px] font-light leading-[1.65] text-white/70">
        Have A Question Or Need Assistance? Fill Out The Form Below And
        We&apos;ll Get Back To You As Soon As Possible.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <div>
          <label htmlFor="contact-full-name" className="sr-only">
            Full Name
          </label>
          <input
            id="contact-full-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder="Full Name"
            className="w-full border-b border-white/25 bg-transparent py-2.5 font-sans text-[16px] font-normal text-white placeholder:text-white/55 transition-colors focus:border-brand-gold focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="sr-only">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder="Email"
            className="w-full border-b border-white/25 bg-transparent py-2.5 font-sans text-[16px] font-normal text-white placeholder:text-white/55 transition-colors focus:border-brand-gold focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-subject" className="sr-only">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder="Subject"
            className="w-full border-b border-white/25 bg-transparent py-2.5 font-sans text-[16px] font-normal text-white placeholder:text-white/55 transition-colors focus:border-brand-gold focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="sr-only">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={3}
            required
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder="Message"
            className="w-full resize-none border-b border-white/25 bg-transparent py-2.5 font-sans text-[16px] font-normal text-white placeholder:text-white/55 transition-colors focus:border-brand-gold focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          {submitted ? (
            <p role="status" className="font-sans text-[12px] text-[#DFD1BA]">
              Thank you. Our team will get back to you shortly.
            </p>
          ) : (
            <span />
          )}

          <button
            type="submit"
            aria-label="Send message"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-gold text-surface-card transition-all duration-200 hover:scale-105 hover:bg-brand-gold-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold cursor-pointer"
          >
            <ArrowRight className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}
