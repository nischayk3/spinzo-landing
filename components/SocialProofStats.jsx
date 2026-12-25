"use client";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  PackageIcon,
  UsersThreeIcon,
  StarIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react";
import { STUDIO_EASE } from "./MotionPrimitives";

const STATS = [
  {
    icon: PackageIcon,
    value: 2000,
    suffix: "+",
    label: "Orders Completed",
    sublabel: "10,000+ clothes cleaned",
    accentColor: "text-[#C4B5FD]",
  },
  {
    icon: UsersThreeIcon,
    value: 1000,
    suffix: "+",
    label: "Happy Customers",
    sublabel: "South Bangalore homes & PGs",
    accentColor: "text-[#10E5B2]",
  },
  {
    icon: StarIcon,
    value: 4.8,
    suffix: " ★",
    isDecimal: true,
    label: "Customer Rating",
    sublabel: "Google & App Stores",
    accentColor: "text-[#FFB324]",
  },
];

function AnimatedStat({ target, suffix, isDecimal }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (!isInView) return;
    const duration = 900;
    const steps = 28;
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
      className="font-display text-2xl sm:text-3xl lg:text-[36px] font-extrabold tracking-[-0.03em] text-white tabular-nums leading-none"
    >
      {isDecimal ? val.toFixed(1) : val.toLocaleString("en-IN")}
      <span className="text-[#C4B5FD]">{suffix}</span>
    </span>
  );
}

export const SocialProofStats = () => {
  return (
    <section
      aria-label="SpinZo Customer Stats"
      className="py-6 sm:py-10 bg-[#FAF8F3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: STUDIO_EASE }}
          className="relative rounded-[26px] sm:rounded-[34px] overflow-hidden bg-[#140A26] shadow-[0_24px_60px_-16px_rgba(20,10,38,0.34)] border border-[#7C3AED]/18"
        >
          {/* MOBILE (<lg): Full-Bleed Namaste Partner Visual with Frosted Stats Overlaid at Bottom */}
          <div className="lg:hidden relative min-h-[450px] sm:min-h-[490px] flex flex-col justify-between">
            <Image
              src="/images/spinzo-partner-namaste-bangalore.jpg"
              alt="Smiling uniformed SpinZo garment care partner in royal-purple SpinZo polo shirt welcoming customers with joined hands"
              fill
              sizes="100vw"
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(20,10,38,0.22) 0%, rgba(20,10,38,0.0) 20%, rgba(20,10,38,0.04) 55%, rgba(20,10,38,0.82) 78%, rgba(20,10,38,0.97) 100%)",
              }}
            />

            <div className="relative z-10 p-4 sm:p-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#140A26]/72 backdrop-blur-md border border-white/18 font-spec text-[11px] font-extrabold uppercase tracking-[0.09em] text-white">
                <ShieldCheckIcon size={15} weight="fill" className="text-[#10E5B2]" />
                TRUSTED BY SOUTH BANGALORE
              </span>
            </div>

            <div className="relative z-10 p-4 sm:p-6 pt-32">
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {STATS.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={`m-${stat.label}`}
                      className="rounded-2xl bg-white/[0.11] backdrop-blur-xl border border-white/20 p-3 text-center flex flex-col items-center justify-center shadow-[0_8px_24px_-8px_rgba(0,0,0,0.35)]"
                    >
                      <Icon size={20} weight="duotone" className={`${stat.accentColor} mb-1.5`} />
                      <AnimatedStat
                        target={stat.value}
                        suffix={stat.suffix}
                        isDecimal={stat.isDecimal}
                      />
                      <p className="text-[11px] font-extrabold text-white mt-1 leading-tight">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* DESKTOP (lg+): Editorial Split Card — Full Uncropped Namaste Partner + Crisp Stats */}
          <div className="hidden lg:grid lg:grid-cols-12 items-stretch min-h-[380px]">
            {/* Left 5 cols: Uncropped 4:3 Uniformed Namaste Partner */}
            <div className="lg:col-span-5 relative overflow-hidden">
              <Image
                src="/images/spinzo-partner-namaste-bangalore.jpg"
                alt="Smiling uniformed SpinZo garment care partner in royal-purple SpinZo polo shirt welcoming customers with joined hands"
                fill
                sizes="42vw"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(20,10,38,0) 68%, #140A26 100%)",
                }}
              />
            </div>

            {/* Right 7 cols: Trust Headline + 3 Frosted Stat Tiles */}
            <div className="lg:col-span-7 p-10 xl:p-12 flex flex-col justify-center">
              <div className="mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#10E5B2]/15 border border-[#10E5B2]/25 font-spec text-xs font-extrabold uppercase tracking-[0.09em] text-[#10E5B2] mb-3.5">
                  <ShieldCheckIcon size={15} weight="fill" />
                  TRUSTED BY SOUTH BANGALORE
                </span>
                <h2 className="font-display text-3xl xl:text-[36px] font-extrabold tracking-[-0.03em] leading-[1.08] text-white">
                  Your clothes, in{" "}
                  <em className="font-editorial font-normal italic text-[#C4B5FD]">
                    safe
                  </em>{" "}
                  hands.
                </h2>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {STATS.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={`d-${stat.label}`}
                      className="rounded-[22px] bg-white/[0.07] border border-white/14 p-5 text-center flex flex-col items-center justify-center"
                    >
                      <Icon size={22} weight="duotone" className={`${stat.accentColor} mb-2`} />
                      <AnimatedStat
                        target={stat.value}
                        suffix={stat.suffix}
                        isDecimal={stat.isDecimal}
                      />
                      <p className="text-sm font-extrabold text-white mt-1.5 leading-tight">
                        {stat.label}
                      </p>
                      <p className="text-[11.5px] text-white/65 mt-0.5">
                        {stat.sublabel}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
