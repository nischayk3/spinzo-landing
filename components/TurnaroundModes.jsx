"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRightIcon,
  LightningIcon,
  ClockIcon,
  CheckCircleIcon,
  SunHorizonIcon,
  MoonStarsIcon,
  TimerIcon,
} from "@phosphor-icons/react";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";
import { HydroWaveCanvas } from "./HydroWaveCanvas";
import { Magnetic, SPRING_SNAPPY, STUDIO_EASE } from "./MotionPrimitives";

const DISPATCH_WINDOWS = {
  immediate: {
    label: "Right Now · 30m",
    icon: TimerIcon,
    pickupTime: "Within 30 mins",
    expressReturn: "Today · +6 to 8 hrs",
    expressDetail:
      "Priority solo-drum wash and humidity-controlled finish for same-day flights, client meetings, or evening plans.",
    standardReturn: "Next working day · 12–24h",
    standardDetail:
      "Full Wash & Fold, Wash & Iron, or Vacuum Steam Press returned neatly packed the following working day.",
  },
  evening: {
    label: "Evening · 8–10 PM",
    icon: MoonStarsIcon,
    pickupTime: "Tonight · 8:00–10:00 PM",
    expressReturn: "Tomorrow · First morning run",
    expressDetail:
      "Collected after office hours and queued into our first morning dispatch loop across BTM, HSR, Koramangala, and Kudlu.",
    standardReturn: "Tomorrow evening · ~8 PM",
    standardDetail:
      "Hand over your weekly bag after work and receive crisp, folded garments back the next evening.",
  },
  morning: {
    label: "Morning · 8–10 AM",
    icon: SunHorizonIcon,
    pickupTime: "Morning · 8:00–10:00 AM",
    expressReturn: "Same evening · 4–6 PM",
    expressDetail:
      "Collected before your morning commute and returned to your flat door or security desk before dinner.",
    standardReturn: "Next morning · 9–11 AM",
    standardDetail:
      "Predictable 24-hour household and office-wear cadence with live stage tracking inside your SpinZo account.",
  },
};

export const TurnaroundModes = () => {
  const [slot, setSlot] = useState("immediate");
  const webAppBase = useTrackedUrl("https://spinzo.in/", { coupon: "SPINZO300" });
  const active = DISPATCH_WINDOWS[slot];

  const modeHref = (mode) =>
    `${webAppBase}${webAppBase.includes("?") ? "&" : "?"}mode=${mode}&slot=${slot}`;

  return (
    <section
      id="speed"
      className="py-12 lg:py-24 bg-[#F3EEFF] text-[#160C28] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        {/* Centered Header + Spring-Gliding Pickup Window Selector */}
        <div className="max-w-3xl mx-auto text-center mb-7 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-[#7C3AED] font-spec text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.08em] shadow-[0_2px_10px_-2px_rgba(124,58,237,0.12)] mb-3.5">
            <ClockIcon size={14} weight="fill" />
            ON YOUR SCHEDULE
          </span>
          <h2 className="text-[28px] sm:text-4xl lg:text-[48px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#160C28] font-display mb-3 lg:mb-4">
            Back in{" "}
            <em className="font-editorial font-normal italic text-[#7C3AED]">
              hours,
            </em>{" "}
            not four rainy days.
          </h2>
          <p className="text-[14.5px] sm:text-[17px] text-[#3F4E6B] leading-[1.58] mb-5 lg:mb-8">
            Because we focus strictly on fast solo-drum washing, stain care, and commercial steam pressing — with zero 5-day chemical dry-cleaning queues — your bag goes straight into an open machine.
          </p>

          {/* Spring-Gliding Pickup Slot Switcher (Crisp 1-Row 3-Col Grid on Mobile, Pill on Desktop) */}
          <div className="grid grid-cols-3 w-full max-w-md mx-auto sm:inline-flex sm:w-auto sm:max-w-none gap-1 p-1 sm:p-1.5 rounded-2xl sm:rounded-full bg-white shadow-[0_8px_24px_-6px_rgba(20,10,38,0.10),0_0_0_1px_rgba(124,58,237,0.08)]">
            {Object.entries(DISPATCH_WINDOWS).map(([key, item]) => {
              const isActive = slot === key;
              const Icon = item.icon;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSlot(key)}
                  className={`relative px-2 py-2 sm:px-5 sm:py-2.5 rounded-xl sm:rounded-full text-[11px] sm:text-[13.5px] font-bold transition-colors flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 ${
                    isActive ? "text-white" : "text-[#3F4E6B] hover:text-[#160C28]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dispatch-slot-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-xl sm:rounded-full bg-[#160C28] shadow-sm"
                    />
                  )}
                  <Icon
                    size={15}
                    weight="duotone"
                    className={`relative z-10 ${isActive ? "text-[#10E5B2]" : "text-[#7C3AED]"}`}
                  />
                  <span className="relative z-10 leading-tight">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile/Tablet Swipe Hint */}
        <div className="flex lg:hidden items-center justify-between mb-3 px-1">
          <span className="font-spec text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#475569]">
            SWIPE TO COMPARE EXPRESS &amp; STANDARD
          </span>
          <span className="font-spec text-[10.5px] font-bold text-[#7C3AED]">
            2 MODES →
          </span>
        </div>

        {/* Two Contrasting High-Craft Speed Cards (Horizontal snap-scroll on Mobile/Tablet, 2-col Grid on Desktop) */}
        <div className="flex lg:grid lg:grid-cols-2 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-px-4 gap-4 sm:gap-6 lg:gap-8 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 pb-4 lg:pb-0 no-scrollbar">
          {/* Card 1: Vibrant Electric Hydro Cobalt Express Card */}
          <div className="relative rounded-[26px] lg:rounded-[32px] bg-[#6D28D9] bg-gradient-to-br from-[#7C3AED] via-[#6D28D9] to-[#4C1D95] text-white p-5 sm:p-8 lg:p-9 overflow-hidden shadow-[0_28px_60px_-14px_rgba(124,58,237,0.45)] flex flex-col justify-between w-[84vw] sm:w-[68vw] lg:w-auto shrink-0 snap-start">
            <HydroWaveCanvas
              variant="cobalt"
              className="absolute inset-0 w-full h-full opacity-75"
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFB324] text-[#160C28] font-spec text-[11px] font-extrabold uppercase tracking-[0.05em]">
                  <LightningIcon size={14} weight="fill" />
                  FASTEST · EXPRESS
                </span>
                <span className="font-spec text-xs font-bold bg-white/15 backdrop-blur-sm border border-white/25 px-3 py-1 rounded-full">
                  Pickup: {active.pickupTime}
                </span>
              </div>

              <h3 className="text-2xl sm:text-[32px] font-extrabold font-display tracking-[-0.03em] leading-tight mb-2">
                6 to 8 Hour Express
              </h3>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`express-${slot}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: STUDIO_EASE }}
                >
                  <p className="inline-block font-spec text-xs font-bold text-[#10E5B2] mb-4">
                    RETURN ESTIMATE: {active.expressReturn.toUpperCase()}
                  </p>
                  <p className="text-[15px] text-white/88 leading-[1.6] mb-6">
                    {active.expressDetail}
                  </p>
                </motion.div>
              </AnimatePresence>

              <ul className="space-y-2.5 mb-8 text-sm font-medium text-white/95">
                <li className="flex items-center gap-2">
                  <CheckCircleIcon size={18} weight="fill" className="text-[#10E5B2] shrink-0" />
                  <span>Priority 30-min doorstep rider &amp; live digital weigh-in</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon size={18} weight="fill" className="text-[#10E5B2] shrink-0" />
                  <span>Dedicated solo drum + humidity-controlled finish</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon size={18} weight="fill" className="text-[#10E5B2] shrink-0" />
                  <span>Real-time updates inside SpinZo Web &amp; App</span>
                </li>
              </ul>
            </div>

            <div className="relative z-10">
              <Magnetic>
                <a
                  href={modeHref("express")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackBookingConversion("Dispatch Timetable - Express", { slot })
                  }
                  className="spinzo-btn-light w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-extrabold"
                >
                  <span>Schedule Express Pickup</span>
                  <ArrowRightIcon size={16} weight="bold" />
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Card 2: Crisp Starch White Standard Card */}
          <div className="spinzo-card rounded-[26px] lg:rounded-[32px] p-5 sm:p-8 lg:p-9 flex flex-col justify-between w-[84vw] sm:w-[68vw] lg:w-auto shrink-0 snap-start">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D1FAE5] text-[#064E3B] font-spec text-[11px] font-extrabold uppercase tracking-[0.05em]">
                  EVERYDAY CADENCE
                </span>
                <span className="font-spec text-xs font-bold bg-[#F3EEFF] text-[#7C3AED] px-3 py-1 rounded-full">
                  Pickup: {active.pickupTime}
                </span>
              </div>

              <h3 className="text-2xl sm:text-[32px] font-extrabold font-display tracking-[-0.03em] text-[#160C28] leading-tight mb-2">
                12 to 24 Hr Standard Care
              </h3>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`standard-${slot}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: STUDIO_EASE }}
                >
                  <p className="inline-block font-spec text-xs font-bold text-[#7C3AED] mb-4">
                    RETURN ESTIMATE: {active.standardReturn.toUpperCase()}
                  </p>
                  <p className="text-[15px] text-[#3F4E6B] leading-[1.6] mb-6">
                    {active.standardDetail}
                  </p>
                </motion.div>
              </AnimatePresence>

              <ul className="space-y-2.5 mb-8 text-sm font-medium text-[#160C28]">
                <li className="flex items-center gap-2">
                  <CheckCircleIcon size={18} weight="fill" className="text-[#7C3AED] shrink-0" />
                  <span>Wash &amp; Fold, Wash &amp; Steam Iron, or Pressing Only</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon size={18} weight="fill" className="text-[#7C3AED] shrink-0" />
                  <span>Pay per order via UPI or card — zero wallet lock-in</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon size={18} weight="fill" className="text-[#7C3AED] shrink-0" />
                  <span>2x garment protection on every sealed bag</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
              <a
                href={modeHref("standard")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackBookingConversion("Dispatch Timetable - Standard", { slot })
                }
                className="spinzo-btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold"
              >
                <span>Schedule Standard Pickup</span>
                <ArrowRightIcon size={16} weight="bold" />
              </a>
              <Link
                href="/pricing"
                className="text-xs font-bold text-[#3F4E6B] hover:text-[#7C3AED] transition-colors"
              >
                Full rate card →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
