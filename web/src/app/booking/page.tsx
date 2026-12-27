"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const STEPS = ["Vehicle", "Service", "Time", "Confirm"];
const VEHICLES = [
  "Porsche",
  "BMW",
  "Mercedes-Benz",
  "Audi",
  "Volkswagen",
  "Other marque",
];
const SERVICES = [
  { name: "Routine maintenance", meta: "60 min · Est. €149" },
  { name: "Brakes and calipers", meta: "90 min · Est. €289" },
  { name: "ECU and fault diagnostics", meta: "45 min · Est. €95" },
  { name: "Laser alignment and chassis", meta: "60 min · Written quote" },
  { name: "Military and fleet servicing", meta: "By schedule · Tax-free" },
];
const SLOTS = ["08:30", "10:00", "11:30", "14:00", "15:30", "17:00"];

export default function BookingPage() {
  const [step, setStep] = useState(0);
  const [vehicle, setVehicle] = useState(VEHICLES[0]);
  const [service, setService] = useState(SERVICES[0].name);
  const [date, setDate] = useState("2026-12-30");
  const [slot, setSlot] = useState(SLOTS[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleConfirm = () => {
    if (!name.trim() || !email.trim()) {
      setError("Enter both your name and email address to confirm.");
      return;
    }
    setError("");
    setDone(true);
  };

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

        <div className="relative z-10 mx-auto max-w-[860px] px-6 sm:px-10">
          <h1
            className="text-[clamp(2.5rem,5vw,4rem)] leading-[1.03] font-semibold tracking-[-0.045em] text-[#0f172a]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Book a service bay
          </h1>
          <p className="mt-4 max-w-[48ch] text-[15.5px] leading-[1.6] text-[#475569]">
            Reserve a drop-off time in under a minute. You approve the written
            quote before any work starts.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[860px] px-6 pt-4 pb-24 sm:px-10 sm:pb-32">
        {/* Capsule stepper */}
        <div className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[#f1f5f9] p-1.5">
          {STEPS.map((label, i) => {
            const active = i === step && !done;
            const completed = i < step || done;
            return (
              <button
                key={label}
                type="button"
                onClick={() => !done && i <= step && setStep(i)}
                className={`relative flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${
                  active
                    ? "text-[#0f172a]"
                    : completed
                      ? "text-[#1d4ed8]"
                      : "text-[#64748b]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="booking-step-pill"
                    transition={{ type: "spring", stiffness: 500, damping: 36 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_4px_12px_-4px_rgba(0,0,0,0.14)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {completed ? (
                    <span className="grid size-5 place-items-center rounded-full bg-[#2563eb] text-white">
                      <Check className="size-3" strokeWidth={2.6} />
                    </span>
                  ) : (
                    <span className="text-[12px] font-semibold opacity-65 tabular-nums">
                      0{i + 1}
                    </span>
                  )}
                  <span>{label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Apple-rounded booking card */}
        <div className="mt-8 rounded-[32px] bg-white p-7 shadow-[0_24px_64px_-28px_rgba(15,23,42,0.14),0_0_0_1px_rgba(0,0,0,0.04)] sm:p-11">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="py-10 text-center"
              >
                <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#edf4ff] text-[#2563eb]">
                  <Check className="size-7" strokeWidth={2.2} />
                </span>
                <h2
                  className="mt-6 text-[28px] font-semibold tracking-[-0.03em] text-[#0f172a]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Request received
                </h2>
                <p className="mx-auto mt-3 max-w-[44ch] text-[15px] leading-[1.6] text-[#475569]">
                  {vehicle} — {service} on{" "}
                  <span className="font-medium text-[#0f172a] tabular-nums">{date}</span> at{" "}
                  <span className="font-medium text-[#0f172a] tabular-nums">{slot}</span>.
                  Demo mode — no email was actually sent.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDone(false);
                    setStep(0);
                    setName("");
                    setEmail("");
                  }}
                  className="btn-shimmer mt-8 inline-flex min-h-[48px] cursor-pointer items-center rounded-full bg-[#3b6bf6] px-7 text-[14.5px] font-semibold text-white hover:bg-[#2563eb]"
                >
                  <span>Book another service</span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-7"
              >
                {step === 0 && (
                  <div className="space-y-4">
                    <h2
                      className="text-[20px] font-semibold tracking-[-0.02em] text-[#0f172a]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Select your marque
                    </h2>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {VEHICLES.map((v) => {
                        const selected = vehicle === v;
                        return (
                          <button
                            key={v}
                            type="button"
                            onClick={() => setVehicle(v)}
                            className={`press-scale flex min-h-[56px] cursor-pointer items-center justify-between rounded-[20px] px-5 text-left text-[15px] font-medium transition-colors ${
                              selected
                                ? "bg-[#edf4ff] text-[#1d4ed8] ring-1 ring-inset ring-[#3b6bf6]/40"
                                : "bg-[#f6f8fc] text-[#334155] hover:bg-[#edf2f8] hover:text-[#0f172a]"
                            }`}
                          >
                            <span>{v}</span>
                            {selected && <Check className="size-4 text-[#2563eb]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-4">
                    <h2
                      className="text-[20px] font-semibold tracking-[-0.02em] text-[#0f172a]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Choose a service
                    </h2>
                    <div className="grid gap-3">
                      {SERVICES.map((s) => {
                        const selected = service === s.name;
                        return (
                          <button
                            key={s.name}
                            type="button"
                            onClick={() => setService(s.name)}
                            className={`press-scale flex min-h-[60px] cursor-pointer flex-wrap items-center justify-between gap-2 rounded-[20px] px-5 py-3 text-left transition-colors ${
                              selected
                                ? "bg-[#edf4ff] text-[#0f172a] ring-1 ring-inset ring-[#3b6bf6]/40"
                                : "bg-[#f6f8fc] text-[#334155] hover:bg-[#edf2f8]"
                            }`}
                          >
                            <span className="text-[15px] font-medium">{s.name}</span>
                            <span
                              className={`text-[13.5px] font-medium tabular-nums ${
                                selected ? "text-[#1d4ed8]" : "text-[#64748b]"
                              }`}
                            >
                              {s.meta}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <label
                        htmlFor="bk-date"
                        className="block text-[14.5px] font-semibold text-[#0f172a]"
                      >
                        Preferred drop-off date
                      </label>
                      <input
                        id="bk-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-2.5 min-h-[48px] w-full max-w-xs rounded-[16px] border border-black/[0.08] bg-[#f6f8fc] px-4 text-[14.5px] text-[#0f172a] tabular-nums"
                      />
                    </div>
                    <div>
                      <div className="mb-3 text-[14.5px] font-semibold text-[#0f172a]">
                        Available bay times
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {SLOTS.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setSlot(t)}
                            className={`press-scale min-h-[46px] cursor-pointer rounded-full px-5 text-[14px] font-medium tabular-nums transition-colors ${
                              slot === t
                                ? "bg-[#3b6bf6] text-white shadow-[0_8px_20px_-6px_rgba(59,107,246,0.45)]"
                                : "bg-[#f6f8fc] text-[#334155] hover:bg-[#e9eff8]"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-5">
                    <div className="rounded-[22px] bg-[#f3f8ff] p-6 text-[14.5px]">
                      <div
                        className="text-[17px] font-semibold text-[#0f172a]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {vehicle}
                      </div>
                      <div className="mt-1 text-[#334155]">{service}</div>
                      <div className="mt-1 font-medium text-[#1d4ed8] tabular-nums">
                        {date} at {slot}
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="bk-name" className="block text-[13.5px] font-medium text-[#0f172a]">
                          Full name
                        </label>
                        <input
                          id="bk-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Morgan"
                          className="mt-2 min-h-[48px] w-full rounded-[16px] border border-black/[0.08] bg-[#f6f8fc] px-4 text-[14.5px] text-[#0f172a]"
                        />
                      </div>
                      <div>
                        <label htmlFor="bk-email" className="block text-[13.5px] font-medium text-[#0f172a]">
                          Email address
                        </label>
                        <input
                          id="bk-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@example.com"
                          className="mt-2 min-h-[48px] w-full rounded-[16px] border border-black/[0.08] bg-[#f6f8fc] px-4 text-[14.5px] text-[#0f172a]"
                        />
                      </div>
                    </div>
                    {error && (
                      <p role="alert" className="text-[13.5px] font-medium text-[#b42318]">
                        {error}
                      </p>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between pt-3">
                  <button
                    type="button"
                    disabled={step === 0}
                    onClick={() => {
                      setError("");
                      setStep((s) => Math.max(0, s - 1));
                    }}
                    className="press-scale inline-flex min-h-[46px] cursor-pointer items-center rounded-full bg-[#f1f5f9] px-6 text-[14px] font-medium text-[#0f172a] hover:bg-[#e5ecf5] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      step < STEPS.length - 1
                        ? setStep((s) => s + 1)
                        : handleConfirm()
                    }
                    className="btn-shimmer inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[#3b6bf6] px-7 text-[14.5px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(59,107,246,0.5)] hover:bg-[#2563eb]"
                  >
                    <span>
                      {step === STEPS.length - 1 ? "Confirm booking" : "Continue"}
                    </span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
