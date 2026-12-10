"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Smartphone, Scale, PackageCheck } from "lucide-react";
import Image from "next/image";
import step1 from "../assets/Step 1.webp";
import step2 from "../assets/Step 2.webp";
import step3 from "../assets/Step 3.webp";

const steps = [
  {
    num: "01",
    icon: Smartphone,
    title: "Tap & Book in 30 Seconds",
    description:
      "Pick Wash & Fold, Wash & Iron, Steam Press, or Shoe Care on the SpinZo app or web. No calls, no negotiation.",
    image: step1,
    caption: "Choose service & instant pickup slot",
  },
  {
    num: "02",
    icon: Scale,
    title: "30-Min Pickup & Live Door Weighing",
    description:
      "A SpinZo rider arrives at your doorstep within 30 minutes and weighs your bag on a digital scale right in front of you.",
    image: step2,
    caption: "Verified weight before your bag leaves",
  },
  {
    num: "03",
    icon: PackageCheck,
    title: "Solo RO Wash & Tracked Delivery",
    description:
      "Washed separately in RO-softened water, tracked live at every stage, and delivered crisp & folded to your doorstep.",
    image: step3,
    caption: "Express 6–8 hrs · Standard 12–24 working hrs",
  },
];

export const HowItWorks = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.25 });

  useEffect(() => {
    if (!inView || paused) return;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % steps.length);
    }, 4200);
    return () => clearInterval(id);
  }, [inView, paused]);

  const current = steps[active];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="py-16 lg:py-24 bg-[#FAF8FF] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="text-center mb-10 md:mb-14 max-w-2xl mx-auto">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#994BFF] mb-2.5 block">
            30-Second Walkthrough
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[44px] font-bold tracking-[-0.02em] leading-[1.12] text-[#120624] font-display mb-3.5">
            From Laundry Basket to Crisp Stack.
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            Tap any step to preview the exact SpinZo app experience.
          </p>
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Left: 3 Interactive Step Selectors */}
          <div className="lg:col-span-7 space-y-3.5 order-2 lg:order-1">
            {steps.map((step, i) => {
              const isSelected = i === active;
              const StepIcon = step.icon;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => {
                    setActive(i);
                    setPaused(true);
                  }}
                  className={`w-full text-left rounded-3xl p-5 sm:p-6 border transition-all duration-200 cursor-pointer relative overflow-hidden ${
                    isSelected
                      ? "bg-white border-[#994BFF] shadow-[0_14px_36px_-14px_rgba(153,75,255,0.28)]"
                      : "bg-white/65 border-purple-100 hover:bg-white hover:border-purple-200"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-[#994BFF] text-white"
                          : "bg-purple-50 text-[#994BFF]"
                      }`}
                    >
                      <StepIcon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-extrabold text-[#994BFF] tabular-nums">
                          {step.num}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-[#120624] font-display">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {isSelected && (
                    <motion.div
                      layoutId="how-active-bar"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#994BFF] to-[#C89BFF]"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Clean Native Phone Stage (uses Step 1/2/3 pre-bezeled iPhone directly, zero double bezel) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2">
            <div className="relative w-[240px] sm:w-[270px] aspect-[9/17] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.num}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    sizes="270px"
                    className="object-contain mix-blend-multiply drop-shadow-[0_24px_40px_rgba(18,6,36,0.18)]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="mt-4 text-xs font-semibold text-[#994BFF] bg-purple-100/70 px-3.5 py-1.5 rounded-full">
              {current.caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
