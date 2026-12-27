"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const DETAILS = [
  { k: "Address", v: "Industriestraße 24, 67655 Kaiserslautern, Germany" },
  { k: "Phone", v: "+49 631 555 0192" },
  { k: "Email", v: "service@militarycarservice.de" },
  { k: "Hours", v: "Mon to Fri 08:00 to 18:00, Sat 09:00 to 14:00" },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-white">
      {/* Sky-to-white page opener matching Home hero & footer */}
      <section className="relative overflow-hidden bg-[#1e78c8] pt-36 pb-16 sm:pt-44 sm:pb-20">
        <img
          src="/images/hero-sky.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top select-none"
          draggable={false}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.22) 34%, rgba(255,255,255,0.82) 76%, #ffffff 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-10">
          <h1
            className="text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-[#0f172a]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Visit the workshop
          </h1>
          <p className="mt-4 max-w-[42ch] text-[15.5px] leading-[1.6] text-[#475569]">
            Questions about a warning light, service interval, or VAT paperwork?
            Call or write directly.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pt-4 pb-24 sm:px-10 sm:pb-32">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10">
          {/* Left column: daylight workshop photo + clean info surface */}
          <div className="flex flex-col gap-6">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[28px] bg-[#edf2f7]">
              <img
                src="/images/work-porsche-bay.jpg"
                alt="Silver Porsche 911 inside the Kaiserslautern workshop bay"
                className="h-full w-full object-cover select-none"
                draggable={false}
              />
            </div>

            <dl className="space-y-5 rounded-[28px] bg-[#f3f8ff] p-8 text-[15px]">
              {DETAILS.map((row) => (
                <div key={row.k} className="grid grid-cols-[88px_minmax(0,1fr)] gap-4">
                  <dt className="font-semibold text-[#0f172a]">{row.k}</dt>
                  <dd className="text-[#334155] tabular-nums">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right column: crisp Apple-rounded message card */}
          <div className="rounded-[32px] bg-white p-8 shadow-[0_24px_64px_-28px_rgba(15,23,42,0.14),0_0_0_1px_rgba(0,0,0,0.04)] sm:p-11">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-14 text-center">
                <span className="grid size-14 place-items-center rounded-full bg-[#edf4ff] text-[#2563eb]">
                  <Check className="size-7" strokeWidth={2.2} />
                </span>
                <h2
                  className="mt-6 text-[26px] font-semibold tracking-[-0.03em] text-[#0f172a]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Message sent
                </h2>
                <p className="mt-2.5 max-w-[36ch] text-[15px] leading-[1.6] text-[#475569]">
                  Demo mode — your form submitted cleanly.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="press-scale mt-8 inline-flex min-h-[46px] cursor-pointer items-center rounded-full bg-[#f1f5f9] px-6 text-[14px] font-medium text-[#0f172a] hover:bg-[#e5ecf5]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-5"
              >
                <h2
                  className="text-[24px] font-semibold tracking-[-0.025em] text-[#0f172a]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Ask a question
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ct-name" className="block text-[13.5px] font-medium text-[#0f172a]">
                      Full name
                    </label>
                    <input
                      id="ct-name"
                      required
                      type="text"
                      placeholder="Alex Morgan"
                      className="mt-2 min-h-[48px] w-full rounded-[16px] border border-black/[0.08] bg-[#f6f8fc] px-4 text-[14.5px] text-[#0f172a]"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-email" className="block text-[13.5px] font-medium text-[#0f172a]">
                      Email address
                    </label>
                    <input
                      id="ct-email"
                      required
                      type="email"
                      placeholder="alex@example.com"
                      className="mt-2 min-h-[48px] w-full rounded-[16px] border border-black/[0.08] bg-[#f6f8fc] px-4 text-[14.5px] text-[#0f172a]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="ct-car" className="block text-[13.5px] font-medium text-[#0f172a]">
                    Vehicle make and model (optional)
                  </label>
                  <input
                    id="ct-car"
                    type="text"
                    placeholder="e.g. BMW X5, Porsche 911"
                    className="mt-2 min-h-[48px] w-full rounded-[16px] border border-black/[0.08] bg-[#f6f8fc] px-4 text-[14.5px] text-[#0f172a]"
                  />
                </div>
                <div>
                  <label htmlFor="ct-msg" className="block text-[13.5px] font-medium text-[#0f172a]">
                    What does your vehicle need?
                  </label>
                  <textarea
                    id="ct-msg"
                    required
                    rows={5}
                    placeholder="Share any warning lights, symptoms, or preferred dates..."
                    className="mt-2 w-full rounded-[18px] border border-black/[0.08] bg-[#f6f8fc] p-4 text-[14.5px] text-[#0f172a]"
                  />
                </div>
                <div className="pt-2">
                  <button
                    type="submit"
                    className="btn-shimmer inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-[#3b6bf6] px-7 text-[14.5px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(59,107,246,0.5)] hover:bg-[#2563eb]"
                  >
                    <span>Send message</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
