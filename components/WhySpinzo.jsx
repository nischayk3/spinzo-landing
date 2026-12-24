"use client";
import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import NumberFlow from "@number-flow/react";
import {
  ArrowRightIcon,
  ArrowsLeftRightIcon,
  DropIcon,
  CheckCircleIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";
import { HydroWaveCanvas } from "./HydroWaveCanvas";
import { Magnetic, STUDIO_EASE } from "./MotionPrimitives";

/* Animated Hairline SVG Garment Care Icons (draws on scroll) */
const AnimatedCareSymbol = ({ title, subtitle, children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.55, delay, ease: STUDIO_EASE }}
    className="flex flex-col items-start gap-2.5 p-4 rounded-2xl bg-white/[0.05] border border-white/[0.09] hover:border-[#10E5B2]/40 transition-colors"
  >
    <div className="w-10 h-10 rounded-xl bg-[#0F52FF]/25 border border-[#38B6FF]/30 flex items-center justify-center text-[#10E5B2]">
      {children}
    </div>
    <div>
      <div className="text-sm font-bold text-white font-display">{title}</div>
      <div className="text-xs text-[#94A3B8] mt-0.5 leading-snug">{subtitle}</div>
    </div>
  </motion.div>
);

export const WhySpinzo = () => {
  const webAppUrl = useTrackedUrl("https://spinzo.in/", { coupon: "SPINZO300" });
  const [sliderPos, setSliderPos] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });

  const [hasInteracted, setHasInteracted] = useState(false);

  // Subtle initial tease animation so visitors immediately spot the interactive lens
  useEffect(() => {
    if (!isInView || hasInteracted) return;
    const t1 = setTimeout(() => setSliderPos(64), 450);
    const t2 = setTimeout(() => setSliderPos(46), 1050);
    const t3 = setTimeout(() => setSliderPos(52), 1550);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isInView, hasInteracted]);

  const updatePosFromClientX = (clientX) => {
    const rect = sliderRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(12, Math.min(88, pct)));
  };

  return (
    <section
      id="why-spinzo"
      ref={sectionRef}
      className="py-8 sm:py-16 lg:py-20 px-2.5 sm:px-6 bg-[#FAF8F3]"
    >
      {/* Full-Bleed Inset Deep Midnight Cobalt Showcase */}
      <div className="relative max-w-7xl mx-auto rounded-[24px] sm:rounded-[40px] bg-[#07142E] text-white overflow-hidden shadow-[0_32px_72px_-16px_rgba(7,20,46,0.42)] surface-grain">
        {/* Interactive Fluid Wave Canvas in Midnight Cobalt */}
        <HydroWaveCanvas
          variant="dark"
          className="absolute inset-0 w-full h-full opacity-90"
        />

        <div className="relative z-10 px-4 py-8 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          {/* Top Header + Animated NumberFlow Telemetry */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end pb-6 mb-6 lg:pb-10 lg:mb-10 border-b border-white/10">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10E5B2]/15 border border-[#10E5B2]/30 font-spec text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.08em] text-[#10E5B2] mb-3 lg:mb-4">
                <DropIcon size={14} weight="fill" />
                THE BANGALORE WARDROBE TAX
              </span>
              <h2 className="text-[28px] sm:text-4xl lg:text-[50px] font-extrabold tracking-[-0.035em] leading-[1.04] font-display text-white">
                Hard water is quietly{" "}
                <em className="font-editorial font-normal italic text-[#10E5B2]">
                  aging
                </em>{" "}
                your favorite clothes.
              </h2>
            </div>

            {/* Live NumberFlow Proof Strip */}
            <div className="lg:col-span-5 grid grid-cols-3 gap-2 sm:gap-3">
              <div className="p-2.5 sm:p-3.5 rounded-2xl bg-white/[0.06] border border-white/10">
                <div className="font-spec text-xl sm:text-[28px] font-extrabold text-[#10E5B2]">
                  &lt;<NumberFlow value={isInView ? 35 : 90} />
                </div>
                <div className="font-spec text-[9px] sm:text-[10px] uppercase tracking-[0.05em] text-[#94A3B8] mt-1 leading-tight">
                  PPM RO WATER
                </div>
              </div>
              <div className="p-2.5 sm:p-3.5 rounded-2xl bg-white/[0.06] border border-white/10">
                <div className="font-spec text-xl sm:text-[28px] font-extrabold text-white">
                  <NumberFlow value={isInView ? 1 : 0} />:1
                </div>
                <div className="font-spec text-[9px] sm:text-[10px] uppercase tracking-[0.05em] text-[#94A3B8] mt-1 leading-tight">
                  SOLO DRUM
                </div>
              </div>
              <div className="p-2.5 sm:p-3.5 rounded-2xl bg-white/[0.06] border border-white/10">
                <div className="font-spec text-xl sm:text-[28px] font-extrabold text-[#FFB324]">
                  <NumberFlow value={isInView ? 4 : 0} suffix="h+" />
                </div>
                <div className="font-spec text-[9px] sm:text-[10px] uppercase tracking-[0.05em] text-[#94A3B8] mt-1 leading-tight">
                  SAVED WEEKLY
                </div>
              </div>
            </div>
          </div>

          {/* Main Interactive Split: Comparison Slider FIRST on Mobile, Side-by-Side on Desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Left (5 cols): 4 Animated Hairline Garment Rules */}
            <div className="lg:col-span-5 space-y-4 lg:space-y-5">
              <p className="text-[14.5px] sm:text-[15.5px] text-[#CBD5E1] leading-[1.6]">
                South Bangalore tanker and borewell water routinely hits 500–750 PPM hardness — turning crisp whites chalky and stiffening cotton towels within weeks. We run every single customer bag through its own isolated drum with RO-softened water and vacuum steam finishing.
              </p>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <AnimatedCareSymbol
                  title="1 Order = 1 Drum"
                  subtitle="Your clothes never touch another household's load."
                  delay={0.05}
                >
                  <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <motion.path
                      d="M4 9l2.2 13h15.6L24 9"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: STUDIO_EASE }}
                    />
                    <motion.path
                      d="M5.2 13.5c2.4-1.4 4.8-1.4 7.2 0s4.8 1.4 10.4 0"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.2, ease: STUDIO_EASE }}
                    />
                  </svg>
                </AnimatedCareSymbol>

                <AnimatedCareSymbol
                  title="Zero Harsh Bleach"
                  subtitle="pH-neutral biodegradable detergent protects darks."
                  delay={0.12}
                >
                  <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <motion.polygon
                      points="14,5 24,22 4,22"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.85, delay: 0.1, ease: STUDIO_EASE }}
                    />
                    <motion.line
                      x1="6"
                      y1="7"
                      x2="22"
                      y2="23"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.45 }}
                    />
                  </svg>
                </AnimatedCareSymbol>

                <AnimatedCareSymbol
                  title="Crisp Steam Press"
                  subtitle="Matte-black trousers, never coal-iron shine."
                  delay={0.18}
                >
                  <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <motion.path
                      d="M8 9h9a6 6 0 0 1 6 6v3H4.5L7 13h14"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.15, ease: STUDIO_EASE }}
                    />
                    <path d="M10 21.5l-1 2.5M14 21.5v2.5M18 21.5l1 2.5" strokeLinecap="round" />
                  </svg>
                </AnimatedCareSymbol>

                <AnimatedCareSymbol
                  title="Wardrobe-Ready Return"
                  subtitle="Crisp hangers or flat fold — zero tag or fabric damage."
                  delay={0.24}
                >
                  <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <motion.rect
                      x="6"
                      y="6"
                      width="16"
                      height="16"
                      rx="3"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.85, delay: 0.2, ease: STUDIO_EASE }}
                    />
                    <circle cx="14" cy="14" r="3.8" />
                    <line x1="7.5" y1="20.5" x2="20.5" y2="7.5" strokeLinecap="round" />
                  </svg>
                </AnimatedCareSymbol>
              </div>
            </div>

            {/* Right (7 cols): Interactive Draggable Hard-Water vs. SpinZo Pure RO Lens (First on Mobile!) */}
            <div className="lg:col-span-7 order-first lg:order-none">
              <div className="flex items-center justify-between mb-2.5 px-1">
                <span className="font-spec text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.06em] text-[#94A3B8]">
                  <span className="hidden sm:inline">INTERACTIVE COMPARISON · </span>DRAG TO COMPARE
                </span>
                <span className="font-spec text-[10.5px] sm:text-[11px] text-[#10E5B2] font-semibold">
                  ← SLIDE →
                </span>
              </div>

              <div
                ref={sliderRef}
                role="slider"
                aria-label="Compare Bangalore Borewell Hard Water vs SpinZo Pure RO Care"
                aria-valuemin={12}
                aria-valuemax={88}
                aria-valuenow={Math.round(sliderPos)}
                aria-valuetext={`${Math.round(sliderPos)}% borewell comparison visible`}
                tabIndex={0}
                onKeyDown={(e) => {
                  setHasInteracted(true);
                  if (e.key === "ArrowLeft") setSliderPos((p) => Math.max(12, p - 6));
                  if (e.key === "ArrowRight") setSliderPos((p) => Math.min(88, p + 6));
                  if (e.key === "Home") setSliderPos(12);
                  if (e.key === "End") setSliderPos(88);
                }}
                onPointerDown={(e) => {
                  setHasInteracted(true);
                  setIsDragging(true);
                  e.currentTarget.setPointerCapture(e.pointerId);
                  updatePosFromClientX(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (isDragging) updatePosFromClientX(e.clientX);
                }}
                onPointerUp={() => setIsDragging(false)}
                className="relative h-[295px] sm:h-[390px] lg:h-[410px] rounded-[22px] sm:rounded-[28px] overflow-hidden select-none touch-none cursor-ew-resize border border-white/15 shadow-[0_24px_56px_-12px_rgba(0,0,0,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10E5B2]"
              >
                {/* RIGHT LAYER (Underneath): SpinZo Pure RO Standard */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#0F52FF] via-[#0B3AC7] to-[#08227A] p-4 sm:p-8 flex flex-col justify-between">
                  <div className="flex justify-end">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#10E5B2] text-[#064E3B] font-spec text-[9.5px] sm:text-[11px] font-extrabold">
                      <CheckCircleIcon size={13} weight="fill" />
                      SPINZO RO · &lt;35 PPM
                    </span>
                  </div>

                  <div className="ml-auto max-w-[240px] sm:max-w-[300px] text-right space-y-2 sm:space-y-3">
                    <div className="font-display text-lg sm:text-3xl font-extrabold text-white leading-tight">
                      Lofted cotton. Zero mineral chalk.
                    </div>
                    <ul className="space-y-1.5 sm:space-y-2 text-[11.5px] sm:text-[13.5px] text-white/92 font-medium">
                      <li>✓ Dedicated 1:1 solo drum</li>
                      <li>✓ Gentle plant-safe wash</li>
                      <li>✓ Matte, wrinkle-free steam press</li>
                      <li>✓ Same-day 6–8 hr return</li>
                    </ul>
                  </div>

                  <div className="flex justify-end">
                    <span className="font-spec text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.06em] text-[#10E5B2]">
                      SOFTENED RO WATER · DAILY
                    </span>
                  </div>
                </div>

                {/* LEFT LAYER (Clipped by sliderPos): Ordinary Borewell & Bulk Dhobi */}
                <div
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                  className={`absolute inset-0 bg-gradient-to-br from-[#2B2927] via-[#1F1D1B] to-[#171614] p-4 sm:p-8 flex flex-col justify-between ${
                    isDragging ? "" : "transition-[clip-path] duration-150 ease-out"
                  }`}
                >
                  <div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#FEF3C7]/15 border border-[#F59E0B]/40 text-[#FBBF24] font-spec text-[9.5px] sm:text-[11px] font-bold">
                      <WarningCircleIcon size={13} weight="fill" />
                      BOREWELL · 620 PPM
                    </span>
                  </div>

                  <div className="max-w-[240px] sm:max-w-[300px] text-left space-y-2 sm:space-y-3">
                    <div className="font-display text-lg sm:text-3xl font-extrabold text-[#D6D3D1] leading-tight">
                      Stiff fibers. Faded darks. Mixed loads.
                    </div>
                    <ul className="space-y-1.5 sm:space-y-2 text-[11.5px] sm:text-[13.5px] text-[#A8A29E] font-medium">
                      <li>✕ Strangers&apos; clothes mixed</li>
                      <li>✕ Hard-water mineral residue</li>
                      <li>✕ Coal-iron scorch shine</li>
                      <li>✕ 3–5 day monsoon delays</li>
                    </ul>
                  </div>

                  <div>
                    <span className="font-spec text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.06em] text-[#A8A29E]">
                      SOUTH BLR TANKER WATER
                    </span>
                  </div>
                </div>

                {/* Tactile Vertical Divider & Scrub Handle */}
                <div
                  style={{ left: `${sliderPos}%` }}
                  className="pointer-events-none absolute top-0 bottom-0 -translate-x-1/2 flex flex-col items-center justify-center"
                >
                  <div className="w-[2px] h-full bg-white/90 shadow-[0_0_14px_rgba(16,229,178,0.85)]" />
                  <div
                    className={`absolute w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-[#07142E] flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.45),0_0_0_4px_rgba(16,229,178,0.35)] transition-transform ${
                      isDragging ? "scale-110" : "scale-100"
                    }`}
                  >
                    <ArrowsLeftRightIcon size={18} weight="bold" />
                  </div>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.06] border border-white/10">
                <div>
                  <p className="text-sm font-bold text-white">
                    Test the SpinZo difference on one everyday bag.
                  </p>
                  <p className="font-spec text-[11px] text-[#94A3B8] mt-0.5">
                    2X GARMENT PROTECTION · PAY AFTER DOORSTEP WEIGH-IN
                  </p>
                </div>
                <Magnetic>
                  <a
                    href={webAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackBookingConversion("Ledger Try First Load")}
                    className="spinzo-btn-light inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap"
                  >
                    <span>Schedule First Pickup</span>
                    <ArrowRightIcon size={15} weight="bold" />
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
