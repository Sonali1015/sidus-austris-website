import Image from "next/image";
import { TESTIMONIALS } from "@/data/home";
import { Container } from "@/components/ui/Container";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-black py-28 lg:py-32"
    >
      <Container>
        <h2
          id="testimonials-heading"
          className="mx-auto mb-20 max-w-[540px] text-center font-serif text-[32px] font-semibold uppercase leading-[1.15] tracking-[0.02em] text-white lg:text-[36px]"
        >
          TRUSTED BY BUSINESSES
          <br />
          THAT VALUE REAL RESULTS
        </h2>
      </Container>

      <div className="flex flex-col gap-10 lg:flex-row lg:items-stretch lg:gap-12 pl-10 pr-10 lg:pl-[max(4rem,calc((100vw-1440px)/2+4rem))] lg:pr-0">
        {/* Left Summary Column */}
        <div className="flex shrink-0 flex-col justify-between lg:w-[270px] lg:py-2">
          <div>
            <span
              aria-hidden="true"
              className="block font-serif text-[44px] leading-none text-white/75"
            >
              &ldquo;
            </span>
            <p className="mt-2 font-serif text-[26px] font-medium leading-[1.2] text-white">
              What Our
              <br />
              Customers are
              <br />
              Saying
            </p>
          </div>

          <p className="mt-8 text-[12px] font-light leading-[1.6] text-white/60 lg:mt-0">
            Real Experiences.
            <br />
            Proven Results.
          </p>
        </div>

        {/* Right Horizontal Testimonial Track */}
        <div
          role="region"
          aria-label="Customer testimonials"
          tabIndex={0}
          className="no-scrollbar flex flex-1 gap-6 overflow-x-auto pb-2 lg:pr-16 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76]"
        >
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex min-h-[330px] w-[340px] shrink-0 flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111111] p-7 lg:w-[360px]"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="block font-serif text-[32px] leading-none text-white/60"
                >
                  &ldquo;
                </span>
                <p className="mt-3 text-[11.5px] font-light leading-[1.7] text-white/75">
                  {item.quote}
                </p>
              </div>

              <div className="mt-7 flex items-center gap-3">
                <Image
                  src={item.avatar}
                  alt={item.author}
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full object-cover"
                />
                <div>
                  <p className="text-[12px] font-medium text-white">
                    {item.author}
                  </p>
                  <p className="text-[10px] font-light text-white/50">
                    {item.timeframe}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
