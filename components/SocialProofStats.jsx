"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import {
  PackageIcon,
  UsersThreeIcon,
  StarIcon,
} from "@phosphor-icons/react";
import { STUDIO_EASE } from "./MotionPrimitives";

const STATS = [
  {
    icon: PackageIcon,
    value: 2000,
    suffix: "+",
    label: "Orders Completed",
    shortLabel: "Orders",
    sublabel: "10,000+ clothes cleaned fresh",
    accentBg: "bg-[#F3EEFF] text-[#7C3AED]",
  },
  {
    icon: UsersThreeIcon,
    value: 1000,
    suffix: "+",
    label: "Happy Homes",
    shortLabel: "Happy Homes",
    sublabel: "Across South Bangalore",
    accentBg: "bg-[#D1FAE5] text-[#059669]",
  },
  {
    icon: StarIcon,
    value: 4.8,
    suffix: " ★",
    isDecimal: true,
    label: "Customer Rating",
    shortLabel: "Rating",
    sublabel: "Google & App Stores",
    accentBg: "bg-[#FEF3C7] text-[#D97706]",
  },
];

function AnimatedStat({ target, suffix, isDecimal }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1100;
    const steps = 32;
    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      const progress = Math.min(1, step / steps);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setVal(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current));
      if (step >= steps) {
        setVal(target);
        clearInterval(timer);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, target, isDecimal]);

  return (
    <span
      ref={ref}
      className="font-display text-[22px] sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.03em] text-[#160C28] tabular-nums leading-none whitespace-nowrap"
    >
      {isDecimal ? val.toFixed(1) : val.toLocaleString("en-IN")}
      <span className="text-[#7C3AED]">{suffix}</span>
    </span>
  );
}

export const SocialProofStats = () => {
  return (
    <section
      aria-label="SpinZo Customer Stats"
      className="pt-6 pb-2 sm:pt-10 sm:pb-4 bg-[#FAF8F3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: STUDIO_EASE }}
          className="rounded-[24px] sm:rounded-[30px] bg-white border border-[#E8E3D9] shadow-[0_14px_36px_-12px_rgba(20,10,38,0.08)] py-5 px-2 sm:p-7 lg:p-8"
        >
          <div className="grid grid-cols-3 divide-x divide-[#ECE7DF]">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center text-center px-2 sm:px-6"
                >
                  <span
                    className={`w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center mb-2 sm:mb-3 ${stat.accentBg}`}
                  >
                    <Icon size={20} weight="duotone" className="sm:w-6 sm:h-6" />
                  </span>
                  <AnimatedStat
                    target={stat.value}
                    suffix={stat.suffix}
                    isDecimal={stat.isDecimal}
                  />
                  <p className="text-[11.5px] sm:text-[15px] font-extrabold text-[#160C28] mt-1.5 leading-tight">
                    <span className="sm:hidden">{stat.shortLabel}</span>
                    <span className="hidden sm:inline">{stat.label}</span>
                  </p>
                  <p className="hidden sm:block text-xs text-[#64748B] mt-0.5">
                    {stat.sublabel}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
