"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";

const testimonials = [
  {
    name: "Sarah T.",
    initials: "ST",
    school: "Raffles Institution",
    subjects: ["H2 Chemistry"],
    quote:
      "The structured approach at Vivota helped me go from a D to an A in just two terms. The tutors genuinely care about understanding, not just memorisation.",
    tutor: "Elijah Lim",
  },
  {
    name: "Marcus W.",
    initials: "MW",
    school: "Hwa Chong Institution",
    subjects: ["H2 Physics", "H2 Math"],
    quote:
      "I was struggling with Physics until I joined Vivota. The biweekly check-ins kept me accountable and the notes are incredibly concise. Went from C to A.",
    tutor: "Tenor Ong",
  },
  {
    name: "Chloe L.",
    initials: "CL",
    school: "National JC",
    subjects: ["H2 Biology"],
    quote:
      "What I love about Vivota is how calm the environment is. No pressure, just steady improvement. My grades improved and so did my confidence.",
    tutor: "Elijah Lim",
  },
  {
    name: "Ryan K.",
    initials: "RK",
    school: "Victoria JC",
    subjects: ["H2 Chemistry", "H2 Biology"],
    quote:
      "The sample notes alone are worth it — they distil everything you need to know. The tutors explain concepts so clearly that even the hardest topics click.",
    tutor: "Jaryl Lee",
  },
  {
    name: "Isabelle C.",
    initials: "IC",
    school: "Anglo-Chinese JC",
    subjects: ["General Paper"],
    quote:
      "Kaiser's GP lessons changed how I approach essays. I went from struggling to hit the word count to consistently scoring As. His feedback is always actionable.",
    tutor: "Kaiser Tan",
  },
  {
    name: "Daniel H.",
    initials: "DH",
    school: "Temasek JC",
    subjects: ["H2 Math"],
    quote:
      "The small class sizes mean you actually get attention. My tutor noticed my weak spots before I even realised them. 95% A/B rate is real — I'm proof.",
    tutor: "Tenor Ong",
  },
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="bg-surface-light py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-text-primary text-center">
          What Our Students Say
        </h2>
        <p className="text-text-secondary text-center mt-4">
          Hear from students across Singapore&apos;s top JCs
        </p>

        <div className="relative mt-12">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="flex-[0_0_100%] sm:flex-[0_0_calc(50%-12px)] lg:flex-[0_0_calc(33.333%-16px)] min-w-0"
                  aria-roledescription="slide"
                >
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-surface-border h-full flex flex-col">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-brand-50 rounded-full flex items-center justify-center">
                        <span className="text-brand-500 font-bold text-sm">
                          {t.initials}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-text-primary">
                          {t.name}
                        </h3>
                        <p className="text-sm text-text-muted">{t.school}</p>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-3">
                      {t.subjects.map((s) => (
                        <span
                          key={s}
                          className="bg-brand-50 text-brand-600 text-xs font-medium px-3 py-1 rounded-full"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    <p className="text-text-secondary text-sm leading-relaxed mt-4 flex-1">
                      &ldquo;{t.quote}&rdquo;
                    </p>

                    <div className="mt-4 pt-4 border-t border-surface-border">
                      <p className="text-sm text-text-muted">
                        Tutor:{" "}
                        <span className="text-brand-500 font-medium">
                          {t.tutor}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={scrollPrev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-surface-border bg-white flex items-center justify-center hover:bg-surface-light transition-colors"
            >
              <svg
                className="w-5 h-5 text-text-secondary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={scrollNext}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-surface-border bg-white flex items-center justify-center hover:bg-surface-light transition-colors"
            >
              <svg
                className="w-5 h-5 text-text-secondary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
