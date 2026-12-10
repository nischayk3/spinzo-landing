"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Droplets, ShieldCheck, Clock, Scale, AlertTriangle, CheckCircle2, ArrowRight } from "lucide-react";
import { CountUp } from "./CountUp";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";

const stats = [
  { value: 2000, suffix: "+", label: "Orders Completed" },
  { value: 10000, suffix: "+", label: "Garments Cared For" },
  { value: 4.8, suffix: "★", label: "South Bangalore Rating", isDecimal: true },
];

const COMPARISON_MODES = {
  home: {
    label: "Home Machine",
    verdict: "Safe, but borewell hard water & balcony racks quietly wear down your clothes.",
    verdictTone: "amber",
    metrics: [
      { name: "Water Quality", value: "Borewell hard water fades darks & stiffens cottons", score: 42, good: false },
      { name: "Hygiene & Privacy", value: "Your own machine — private, zero stranger mixing", score: 95, good: true },
      { name: "Monsoon & Effort", value: "3–4 hrs/week + damp indoor drying rack smell", score: 35, good: false },
      { name: "Ironing & Finish", value: "Still chasing a local istri shop or ironing yourself", score: 30, good: false },
    ],
  },
  dhobi: {
    label: "Local Dhobi / Apps",
    verdict: "Mixed bulk drums, coal-iron burns, 4-day delays & prepaid wallet traps.",
    verdictTone: "red",
    metrics: [
      { name: "Water Quality", value: "Harsh industrial bleach & unsoftened water", score: 28, good: false },
      { name: "Hygiene & Privacy", value: "Bulk-washed with strangers' loads; missing socks", score: 20, good: false },
      { name: "Turnaround & Trust", value: "3–5 day delays & mystery warehouse billing weights", score: 30, good: false },
      { name: "Garment Safety", value: "Coal-iron shine marks & zero real compensation", score: 25, good: false },
    ],
  },
  spinzo: {
    label: "SpinZo",
    verdict: "Feels like washing at home — upgraded with RO water, solo drums & 30-min pickup.",
    verdictTone: "violet",
    metrics: [
      { name: "Water Quality", value: "100% RO-softened water + pH-neutral bio detergents", score: 100, good: true },
      { name: "Hygiene & Privacy", value: "1 Order = 1 Dedicated Machine (0% mixing, ever)", score: 100, good: true },
      { name: "Turnaround & Trust", value: "30-min pickup · 6–8h Express or 12–24 working hrs", score: 98, good: true },
      { name: "Garment Safety", value: "Live doorstep digital scale · 2× protection · No wallet trap", score: 100, good: true },
    ],
  },
};

export const WhySpinzo = () => {
  const [selected, setSelected] = useState("spinzo");
  const webAppUrl = useTrackedUrl("https://spinzo.in/");
  const active = COMPARISON_MODES[selected];

  return (
    <section id="why-spinzo" className="py-16 lg:py-24 bg-[#FAF8FF] border-b border-purple-100/80 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        {/* Architectural Hairline Stat Strip */}
        <div className="grid grid-cols-3 divide-x divide-purple-200/70 rounded-3xl bg-white border border-purple-100 shadow-sm mb-14 py-5 sm:py-7">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center px-2 sm:px-6">
              <div className="text-[22px] sm:text-4xl font-extrabold text-[#120624] tabular-nums font-display tracking-tight">
                <CountUp target={stat.value} isDecimal={stat.isDecimal} />
                <span className="text-[#994BFF] ml-0.5">{stat.suffix}</span>
              </div>
              <p className="text-[11px] sm:text-xs font-semibold text-zinc-500 mt-1 leading-tight">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Section Header: Built for First-Time Skeptics */}
        <div className="text-center max-w-2xl mx-auto mb-9">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#994BFF] mb-2.5 block">
            For First-Timers &amp; Skeptics
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[44px] font-bold tracking-[-0.02em] leading-[1.12] text-[#120624] font-display mb-3.5">
            Never tried outside laundry?
            <br className="hidden sm:block" /> See why SpinZo feels like home — only better.
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            Tap below to compare what actually happens to your clothes at home, at a local dhobi, and inside SpinZo.
          </p>
        </div>

        {/* Interactive 3-Way Segmented Control */}
        <div className="flex justify-center mb-7">
          <div className="inline-grid grid-cols-3 gap-1 p-1.5 rounded-2xl bg-purple-100/70 border border-purple-200/70 w-full max-w-md">
            {Object.entries(COMPARISON_MODES).map(([key, item]) => {
              const isActive = selected === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelected(key)}
                  className={`relative py-2.5 px-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    isActive ? "text-white" : "text-zinc-600 hover:text-[#120624]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="compare-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className={`absolute inset-0 rounded-xl shadow-md ${
                        key === "spinzo"
                          ? "bg-[#994BFF]"
                          : key === "home"
                          ? "bg-[#120624]"
                          : "bg-zinc-800"
                      }`}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Scorecard Panel */}
        <div className="bg-white rounded-3xl border border-purple-100 shadow-[0_16px_44px_-16px_rgba(18,6,36,0.1)] p-5 sm:p-8 max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {/* Verdict Header */}
              <div
                className={`flex items-start gap-3 p-4 rounded-2xl mb-6 border ${
                  active.verdictTone === "violet"
                    ? "bg-purple-50/90 border-purple-200 text-[#120624]"
                    : active.verdictTone === "amber"
                    ? "bg-amber-50/80 border-amber-200 text-amber-950"
                    : "bg-rose-50/80 border-rose-200 text-rose-950"
                }`}
              >
                {active.verdictTone === "violet" ? (
                  <CheckCircle2 className="w-5 h-5 text-[#994BFF] shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle
                    className={`w-5 h-5 shrink-0 mt-0.5 ${
                      active.verdictTone === "amber" ? "text-amber-600" : "text-rose-600"
                    }`}
                  />
                )}
                <p className="text-sm font-semibold leading-snug">{active.verdict}</p>
              </div>

              {/* 4 Animated Metric Bars */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {active.metrics.map((metric) => (
                  <div
                    key={metric.name}
                    className="p-4 rounded-2xl bg-[#FAF8FF] border border-purple-100/80"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#120624]">
                        {metric.name}
                      </span>
                      <span
                        className={`text-xs font-bold ${
                          metric.good ? "text-emerald-600" : "text-rose-600"
                        }`}
                      >
                        {metric.good ? "High" : "Risk"}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed mb-3">
                      {metric.value}
                    </p>
                    <div className="h-2 w-full rounded-full bg-purple-100 overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: metric.score / 100 }}
                        transition={{ type: "spring", stiffness: 220, damping: 26 }}
                        className={`h-full rounded-full origin-left ${
                          selected === "spinzo"
                            ? "bg-gradient-to-r from-[#994BFF] to-emerald-500"
                            : metric.good
                            ? "bg-emerald-500"
                            : "bg-rose-400"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Risk-Reversal Whisper */}
          <div className="mt-7 pt-6 border-t border-purple-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-zinc-600 text-center sm:text-left">
              <strong className="text-[#120624]">Still unsure?</strong> Test us with 3 everyday tees first. Pay after delivery — zero lock-in.
            </p>
            <a
              href={webAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackBookingConversion("Skeptic Lab Try Small Bag")}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#120624] hover:bg-[#994BFF] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
            >
              Try One Small Bag
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
