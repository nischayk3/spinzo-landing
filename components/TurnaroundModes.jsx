"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Clock, CheckCircle2, ArrowRight, Moon, Sun, CalendarClock } from "lucide-react";
import Link from "next/link";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";

const TIME_SLOTS = {
  now: {
    label: "Right Now",
    expressWindow: "Picked up in 30 mins → Back in 6–8 hrs",
    expressNote: "Ideal for urgent flights, evening plans, or same-day fresh clothes.",
    standardWindow: "Picked up in 30 mins → Back in 12–24 working hrs",
    standardNote: "Crisp, folded, and delivered next working day — zero false promises.",
  },
  tonight: {
    label: "Tonight · 8 PM",
    expressWindow: "Picked up ~8:30 PM → First morning priority slot",
    expressNote: "Goes straight to the front of our morning express cycle so you wear it early.",
    standardWindow: "Picked up ~8:30 PM → Delivered fresh tomorrow",
    standardNote: "Book after work at 8 PM, wake up stress-free, get crisp clothes the very next day.",
  },
  tomorrow: {
    label: "Next Morning",
    expressWindow: "Picked up 9:30 AM → Back by 5:30 PM same day",
    expressNote: "Morning pickup, back before dinner — 6–8 hours guaranteed.",
    standardWindow: "Picked up 9:30 AM → Back next morning",
    standardNote: "Steady 12–24 working-hour turnaround for weekly loads, formals & steam press.",
  },
};

export const TurnaroundModes = () => {
  const [slot, setSlot] = useState("tonight");
  const webAppBase = useTrackedUrl("https://spinzo.in/");
  const activeSlot = TIME_SLOTS[slot];

  return (
    <section id="speed" className="py-16 lg:py-24 bg-[#0D051B] text-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[260px] bg-[#994BFF]/22 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 md:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C89BFF] mb-2.5 block">
            Live Turnaround Simulator
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[44px] font-bold tracking-[-0.02em] leading-[1.12] font-display mb-3.5">
            Honest Timelines. Zero Guesswork.
          </h2>
          <p className="text-sm sm:text-base text-purple-100/75 leading-relaxed">
            Tap when you&apos;d like us to pick up — see exactly when your fresh clothes come back.
          </p>
        </div>

        {/* Interactive Pickup Time-Slot Selector */}
        <div className="flex justify-center mb-9">
          <div className="inline-grid grid-cols-3 gap-1 p-1.5 rounded-2xl bg-white/[0.06] border border-white/15 w-full max-w-md">
            {Object.entries(TIME_SLOTS).map(([key, item]) => {
              const isActive = slot === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSlot(key)}
                  className={`relative py-2.5 px-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    isActive ? "text-white" : "text-purple-200/70 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="slot-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#994BFF] shadow-md shadow-purple-900/40"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Express vs Standard Dynamic Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7">
          {/* Express Card */}
          <div className="rounded-3xl p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-[#994BFF] via-[#7B2CE8] to-[#5113AD] border border-white/25 shadow-[0_24px_60px_-15px_rgba(153,75,255,0.45)]">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider bg-white/20 text-white">
                  <Zap className="w-3.5 h-3.5" />
                  EXPRESS · 6–8 HRS GUARANTEED
                </span>
                <div className="w-10 h-10 rounded-2xl bg-white/15 flex items-center justify-center">
                  <Sun className="w-5 h-5 text-white" />
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold font-display mb-3">
                Express Care
              </h3>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`exp-${slot}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl bg-black/20 border border-white/15 p-4 mb-6"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-300 mb-1">
                    <CalendarClock className="w-4 h-4" />
                    <span>{activeSlot.expressWindow}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed">
                    {activeSlot.expressNote}
                  </p>
                </motion.div>
              </AnimatePresence>

              <ul className="space-y-2.5 mb-8">
                {[
                  "Priority 30-minute doorstep pickup",
                  "Dedicated solo-drum RO wash & controlled dry",
                  "Live rider & order tracking inside SpinZo app",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/95">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`${webAppBase}${webAppBase.includes("?") ? "&" : "?"}mode=express&slot=${slot}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackBookingConversion("Turnaround Simulator - Express", { slot })}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl font-bold text-sm sm:text-base bg-white text-[#120624] hover:bg-purple-50 shadow-lg transition-colors"
            >
              Lock Express Pickup
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Standard Card */}
          <div className="rounded-3xl p-6 sm:p-8 flex flex-col justify-between bg-white/[0.05] border border-white/15 backdrop-blur-md">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider bg-white/10 text-purple-200">
                  <Clock className="w-3.5 h-3.5" />
                  STANDARD · 12–24 WORKING HRS
                </span>
                <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center">
                  <Moon className="w-5 h-5 text-white" />
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold font-display mb-3">
                Standard Care
              </h3>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`std-${slot}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl bg-white/[0.05] border border-white/12 p-4 mb-6"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#C89BFF] mb-1">
                    <CalendarClock className="w-4 h-4" />
                    <span>{activeSlot.standardWindow}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-purple-100/80 leading-relaxed">
                    {activeSlot.standardNote}
                  </p>
                </motion.div>
              </AnimatePresence>

              <ul className="space-y-2.5 mb-8">
                {[
                  "Free 30-min doorstep pickup & next-day drop",
                  "Wash & Fold, Wash & Iron, Steam Press & Premium Care",
                  "Pay per order — zero prepaid wallet lock-in",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#C89BFF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`${webAppBase}${webAppBase.includes("?") ? "&" : "?"}mode=standard&slot=${slot}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackBookingConversion("Turnaround Simulator - Standard", { slot })}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl font-bold text-sm sm:text-base bg-[#994BFF] text-white hover:bg-[#A862FF] transition-colors"
            >
              Schedule Standard Pickup
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="text-center mt-10">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 text-sm font-semibold text-purple-200 hover:text-white transition-colors"
          >
            Want to check per-kg or per-piece rates?
            <span className="underline underline-offset-4 text-[#C89BFF]">View Transparent Rate Card</span>
            <ArrowRight className="w-4 h-4 text-[#C89BFF]" />
          </Link>
        </div>
      </div>
    </section>
  );
};
