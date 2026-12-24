"use client";
import { motion } from "framer-motion";
import {
  DeviceMobileIcon,
  ScalesIcon,
  DropIcon,
  PackageIcon,
  CheckCircleIcon,
} from "@phosphor-icons/react";
import { STUDIO_EASE } from "./MotionPrimitives";

const CUSTODY_STAGES = [
  {
    step: "01",
    timestamp: "45 SECONDS",
    title: "Tap a Slot on Web or App",
    detail:
      "Pick your neighborhood, choose Wash & Fold, Steam Iron, or Blanket Care, and lock a 30-minute or scheduled pickup slot — zero phone tag.",
    checkpoint: "Instant rider assignment",
    icon: DeviceMobileIcon,
    accentBg: "bg-[#7C3AED]",
    accentSoft: "bg-[#F3EEFF] text-[#7C3AED]",
    cardBg: "bg-white",
    stickyTop: "lg:top-24",
  },
  {
    step: "02",
    timestamp: "WITHIN 30 MIN",
    title: "Weighed Live at Your Flat Door",
    detail:
      "Our rider weighs your bag right in front of you on a digital scale and seals it in your own private bag — zero guesswork, zero weight surprises.",
    checkpoint: "Weight locked before pickup",
    icon: ScalesIcon,
    accentBg: "bg-[#059669]",
    accentSoft: "bg-[#D1FAE5] text-[#064E3B]",
    cardBg: "bg-[#FAFDFB]",
    stickyTop: "lg:top-28",
  },
  {
    step: "03",
    timestamp: "IN OUR HUB",
    title: "Solo-Drum Wash & Steam Finish",
    detail:
      "Your sealed bag runs alone inside its own dedicated drum with soft water and gentle plant-safe detergent, followed by humidity-controlled drying and crisp steam pressing.",
    checkpoint: "1 Order = 1 Drum · Zero mix-ups",
    icon: DropIcon,
    accentBg: "bg-[#D97706]",
    accentSoft: "bg-[#FEF3C7] text-[#92400E]",
    cardBg: "bg-[#FFFDF8]",
    stickyTop: "lg:top-32",
  },
  {
    step: "04",
    timestamp: "6–8 HRS EXPRESS",
    title: "Hand-Checked & Back on Hangers",
    detail:
      "Every garment count and finish is checked before packing — returned crisp on hangers or squared flat at your flat door or society lobby. Pay via UPI or card.",
    checkpoint: "2x Garment Protection included",
    icon: PackageIcon,
    accentBg: "bg-[#140A26]",
    accentSoft: "bg-[#E2E8F0] text-[#160C28]",
    cardBg: "bg-[#F8FAFC]",
    stickyTop: "lg:top-36",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-12 lg:py-28 bg-white text-[#160C28]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-start">
          {/* Left Sticky Editorial Rail (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3EEFF] text-[#7C3AED] font-spec text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.08em] mb-3 lg:mb-4">
              HOW IT WORKS
            </span>
            <h2 className="text-[28px] sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#160C28] font-display mb-3 lg:mb-5">
              Track every spin like a{" "}
              <em className="font-editorial font-normal italic text-[#7C3AED]">
                flight.
              </em>
            </h2>
            <p className="text-[14.5px] lg:text-[15.5px] text-[#3F4E6B] leading-[1.6]">
              Four simple handoffs — every bag weighed at your door, washed alone, and delivered crisp so you never wonder where your favorite white shirt went.
            </p>
          </div>

          {/* Right Column (7 cols): Horizontal Snap Rail on Mobile/Tablet, Sticky Card Stack on Desktop */}
          <div className="lg:col-span-7">
            <div className="flex lg:hidden items-center justify-between mb-3 px-1">
              <span className="font-spec text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#475569]">
                SWIPE THROUGH ALL 4 STEPS
              </span>
              <span className="font-spec text-[10.5px] font-bold text-[#7C3AED]">
                01 → 04
              </span>
            </div>
            <div className="flex lg:block overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-px-4 gap-4 lg:space-y-5 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 pb-4 lg:pb-0 no-scrollbar">
              {CUSTODY_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                return (
                  <motion.article
                    key={stage.step}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.45, delay: idx * 0.04, ease: STUDIO_EASE }}
                    className={`lg:sticky ${stage.stickyTop} ${stage.cardBg} rounded-[24px] lg:rounded-[28px] p-5 sm:p-8 shadow-[0_18px_44px_-12px_rgba(20,10,38,0.12),0_0_0_1px_rgba(22,12,40,0.07)] w-[80vw] sm:w-[62vw] lg:w-auto shrink-0 snap-start flex flex-col justify-between`}
                  >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-12 h-12 rounded-2xl ${stage.accentBg} text-white flex items-center justify-center shadow-md`}
                      >
                        <Icon size={24} weight="duotone" />
                      </span>
                      <div>
                        <span className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#64748B] block">
                          STAGE {stage.step}
                        </span>
                        <span
                          className={`inline-block font-spec text-xs font-extrabold px-2.5 py-0.5 rounded-full mt-0.5 ${stage.accentSoft}`}
                        >
                          {stage.timestamp}
                        </span>
                      </div>
                    </div>

                    <span className="font-display text-4xl font-extrabold text-[#160C28]/8 select-none">
                      {stage.step}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#160C28] font-display tracking-[-0.025em] mb-2.5">
                    {stage.title}
                  </h3>
                  <p className="text-[15px] text-[#3F4E6B] leading-[1.62] mb-5">
                    {stage.detail}
                  </p>

                    <div className="pt-4 border-t border-[#E4E8F0] flex items-center gap-2 text-xs font-bold text-[#059669]">
                      <CheckCircleIcon size={17} weight="fill" />
                      <span>{stage.checkpoint}</span>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
