"use client";
import { motion } from "framer-motion";
import {
  ArrowRightIcon,
  DropIcon,
  ShieldCheckIcon,
  SparkleIcon,
  TimerIcon,
} from "@phosphor-icons/react";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";
import { HydroWaveCanvas } from "./HydroWaveCanvas";
import { Magnetic, STUDIO_EASE } from "./MotionPrimitives";

const PROMISES = [
  {
    icon: ShieldCheckIcon,
    accent: "text-[#10E5B2] bg-[#10E5B2]/15",
    title: "1 Order = 1 Drum",
    desc: "Washed completely alone — never mixed with another household's load.",
  },
  {
    icon: DropIcon,
    accent: "text-[#38B6FF] bg-[#7C3AED]/25",
    title: "Soft RO Water",
    desc: "Gentle on whites and darks. Zero Bangalore borewell stiffness.",
  },
  {
    icon: SparkleIcon,
    accent: "text-[#FFB324] bg-[#FFB324]/15",
    title: "Crisp Steam Press",
    desc: "Matte, ready-to-wear finish — never coal-iron scorch shine.",
  },
  {
    icon: TimerIcon,
    accent: "text-[#10E5B2] bg-[#10E5B2]/15",
    title: "Back in 6–8 Hours",
    desc: "30-min pickup, weighed live at your door, hanging crisp tonight.",
  },
];

export const WhySpinzo = () => {
  const webAppUrl = useTrackedUrl("https://spinzo.in/", { coupon: "SPINZO300" });

  return (
    <section
      id="why-spinzo"
      className="py-8 sm:py-14 lg:py-20 px-4 sm:px-6 bg-[#FAF8F3]"
    >
      <div className="relative max-w-7xl mx-auto rounded-[26px] sm:rounded-[36px] bg-[#140A26] text-white overflow-hidden shadow-[0_28px_64px_-16px_rgba(20,10,38,0.40)]">
        <HydroWaveCanvas
          variant="dark"
          className="absolute inset-0 w-full h-full opacity-80"
        />

        <div className="relative z-10 px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 lg:mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10E5B2]/15 border border-[#10E5B2]/25 font-spec text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#10E5B2] mb-3">
                THE SPINZO STANDARD
              </span>
              <h2 className="text-[28px] sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.035em] leading-[1.05] font-display text-white">
                Built for people who never trusted{" "}
                <em className="font-editorial font-normal italic text-[#10E5B2]">
                  outside
                </em>{" "}
                laundry.
              </h2>
            </div>

            <div className="hidden lg:block shrink-0">
              <Magnetic>
                <a
                  href={webAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackBookingConversion("Why SpinZo Desktop CTA")}
                  className="spinzo-btn-light inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-extrabold whitespace-nowrap"
                >
                  <span>Schedule First Pickup</span>
                  <ArrowRightIcon size={16} weight="bold" />
                </a>
              </Magnetic>
            </div>
          </div>

          {/* 4 Crisp, Instant-Scan Promise Cards (2x2 on Mobile, 4-Col on Desktop) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {PROMISES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: STUDIO_EASE }}
                  className="p-4 sm:p-5 rounded-2xl bg-white/[0.06] border border-white/[0.10] flex flex-col justify-between"
                >
                  <div>
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 ${item.accent}`}
                    >
                      <Icon size={20} weight="duotone" />
                    </span>
                    <h3 className="text-[15px] sm:text-lg font-extrabold text-white font-display tracking-[-0.02em] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13.5px] text-[#CBD5E1] leading-[1.5]">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile Single Clean CTA */}
          <div className="lg:hidden mt-6">
            <a
              href={webAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackBookingConversion("Why SpinZo Mobile CTA")}
              className="spinzo-btn-light w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-extrabold"
            >
              <span>Schedule First Pickup</span>
              <ArrowRightIcon size={16} weight="bold" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
