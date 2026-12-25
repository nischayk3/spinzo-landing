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
    timestamp: "30 SECONDS",
    title: "Book on App or Web",
    detail:
      "Pick Wash & Fold, Steam Ironing, or Shoe Care and choose a 30-min or scheduled pickup slot — no phone calls needed.",
    checkpoint: "Instant pickup confirmation",
    icon: DeviceMobileIcon,
    accentBg: "bg-[#7C3AED]",
    accentSoft: "bg-[#F3EEFF] text-[#7C3AED]",
    cardBg: "bg-white",
    stickyTop: "lg:top-24",
  },
  {
    step: "02",
    timestamp: "WITHIN 30 MIN",
    title: "Doorstep Pickup & Live Weighing",
    detail:
      "Our uniformed SpinZo rider arrives at your door, weighs your clothes on a digital scale right in front of you, and seals your bag.",
    checkpoint: "Weight locked at your door",
    icon: ScalesIcon,
    accentBg: "bg-[#059669]",
    accentSoft: "bg-[#D1FAE5] text-[#064E3B]",
    cardBg: "bg-[#FAFDFB]",
    stickyTop: "lg:top-28",
  },
  {
    step: "03",
    timestamp: "AT OUR HUB",
    title: "Washed Alone in Soft Water",
    detail:
      "Your clothes go into their own separate machine with soft RO water and gentle detergent, then neatly folded or steam-ironed.",
    checkpoint: "1 Order = 1 Machine · Never mixed",
    icon: DropIcon,
    accentBg: "bg-[#D97706]",
    accentSoft: "bg-[#FEF3C7] text-[#92400E]",
    cardBg: "bg-[#FFFDF8]",
    stickyTop: "lg:top-32",
  },
  {
    step: "04",
    timestamp: "6–8 HRS EXPRESS",
    title: "Delivered Fresh to Your Door",
    detail:
      "Every order is checked before packing and delivered clean, folded, or on hangers. Pay easily via UPI or card — no prepaid wallet needed.",
    checkpoint: "Pay per order · 2× damage cover",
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F3EEFF] text-[#7C3AED] font-spec text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.09em] mb-3.5 lg:mb-4">
              HOW IT WORKS
            </span>
            <h2 className="text-[28px] sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#160C28] font-display mb-3 lg:mb-5">
              Simple laundry in{" "}
              <em className="font-editorial font-normal italic text-[#7C3AED]">
                4 easy
              </em>{" "}
              steps.
            </h2>
            <p className="text-[14.5px] lg:text-[15.5px] text-[#3F4E6B] leading-[1.6]">
              No phone calls, no hidden charges, and zero confusion. Here is exactly what happens from doorstep pickup to fresh delivery.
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
                          STEP {stage.step}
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
