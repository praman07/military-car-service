"use client";

type ReviewItem = {
  quote: string;
  name: string;
  vehicle: string;
  initials: string;
};

// Placeholder customer review cards — replace with verified customer/Google reviews before launch.
const COL_A: ReviewItem[] = [
  {
    quote:
      "Clear written quote before any wrench turned. Picked up my X5 right on schedule with zero surprise line items.",
    name: "David M.",
    vehicle: "BMW X5 xDrive",
    initials: "DM",
  },
  {
    quote:
      "Best English-speaking shop in Kaiserslautern. They walked me through the ECU fault trace in two minutes.",
    name: "Hannah K.",
    vehicle: "Audi Q5",
    initials: "HK",
  },
  {
    quote:
      "Fast oil and filter service while I waited. Spotless floor, honest pricing, and ready for VAT paperwork.",
    name: "Trevor R.",
    vehicle: "VW Golf GTI",
    initials: "TR",
  },
];

const COL_B: ReviewItem[] = [
  {
    quote:
      "Finally a workshop that handles USAREUR tax-free billing smoothly without making you chase missing stamps.",
    name: "Marcus B.",
    vehicle: "Mercedes-Benz E-Class",
    initials: "MB",
  },
  {
    quote:
      "Pads, rotors, and brake fluid flush done in one afternoon. Braking feels brand new on the Autobahn.",
    name: "Rachel S.",
    vehicle: "Porsche Macan",
    initials: "RS",
  },
  {
    quote:
      "Straight answers, fair labor hours, and clean records for my service binder when it comes time to sell.",
    name: "Daniel T.",
    vehicle: "BMW 330i",
    initials: "DT",
  },
];

const COL_C: ReviewItem[] = [
  {
    quote:
      "Caught a minor suspension bushing before inspection and saved me a second trip back to base.",
    name: "Chris W.",
    vehicle: "Audi A4 Avant",
    initials: "CW",
  },
  {
    quote:
      "Cleanest garage I have stepped into in Germany. They treated my 911 like it belonged to them.",
    name: "Lukas H.",
    vehicle: "Porsche 911",
    initials: "LH",
  },
  {
    quote:
      "Booked online on Tuesday, dropped off Wednesday morning, drove home sorted by 15:00.",
    name: "Megan P.",
    vehicle: "VW Tiguan",
    initials: "MP",
  },
];

function ReviewCard({ item }: { item: ReviewItem }) {
  return (
    <figure className="rounded-[24px] bg-white p-8 shadow-[0_8px_22px_-14px_rgba(0,0,0,0.07),0_0_0_1px_rgba(0,0,0,0.03)]">
      <blockquote className="text-[15px] leading-[1.65] text-[#1e293b]">
        “{item.quote}”
      </blockquote>
      <figcaption className="mt-7 flex items-center gap-3.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[12px] font-semibold text-[#0f172a]">
          {item.initials}
        </span>
        <div className="min-w-0">
          <div
            className="text-[14px] font-semibold text-[#0f172a]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {item.name}
          </div>
          <div className="text-[12.5px] text-[#64748b]">{item.vehicle}</div>
        </div>
      </figcaption>
    </figure>
  );
}

function ReviewColumn({
  items,
  direction,
  className = "",
}: {
  items: ReviewItem[];
  direction: "up" | "down";
  className?: string;
}) {
  const doubled = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className={`flex flex-col gap-8 pb-8 ${
          direction === "up" ? "reviews-col-up" : "reviews-col-down"
        }`}
      >
        {doubled.map((item, idx) => (
          <ReviewCard key={`${item.name}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export function CustomerReviews() {
  return (
    <section
      aria-label="Customer ratings and reviews"
      className="relative overflow-hidden bg-white py-28 sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-8 sm:px-12">
        <div className="mx-auto flex max-w-[640px] flex-col items-center text-center">
          <h2
            className="text-[clamp(2rem,4vw,3.3rem)] leading-[1.06] font-semibold tracking-[-0.04em] text-[#0f172a]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Trusted by local drivers.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.6] text-[#525e70]">
            Plain-English updates and honest invoices keep customers coming back.
          </p>
        </div>

        <div className="reviews-grid relative mt-20 grid h-[560px] grid-cols-1 gap-8 overflow-hidden p-2 sm:grid-cols-2 lg:grid-cols-3">
          <ReviewColumn items={COL_A} direction="up" />
          <ReviewColumn items={COL_B} direction="down" className="hidden sm:block" />
          <ReviewColumn items={COL_C} direction="up" className="hidden lg:block" />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-white via-white/80 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-white via-white/80 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
