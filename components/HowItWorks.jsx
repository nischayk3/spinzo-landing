"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { DeviceMobileIcon } from "@phosphor-icons/react";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { STUDIO_EASE } from "./MotionPrimitives";
import { AppPlatformLinks } from "./AppPlatformLinks";

const APP_STEPS = [
  {
    step: "STEP 01",
    badge: "30 SECONDS",
    title: "Pick Your Service",
    detail:
      "Choose Wash & Fold, Wash & Iron, Steam Iron, or Blanket Wash right on the SpinZo app.",
    image: "/images/app/step-1.webp",
    alt: "SpinZo app home screen showing Same Day Delivery and Wash & Fold, Wash & Iron, Steam Iron, and Blanket Wash options",
    accentBg: "bg-[#7C3AED] text-white",
  },
  {
    step: "STEP 02",
    badge: "20–30 MIN PICKUP",
    title: "Choose Instant or Scheduled",
    detail:
      "Book an instant 30-min pickup or pick a time slot. Our rider weighs your clothes live at your door.",
    image: "/images/app/step-2.webp",
    alt: "SpinZo app pickup slot screen with Instant 20-30 min and Schedule Later date and time slots",
    accentBg: "bg-[#10E5B2] text-[#064E3B]",
  },
  {
    step: "STEP 03",
    badge: "6–8 HR EXPRESS",
    title: "Track Live Until Delivery",
    detail:
      "Follow every step in real time — washed alone in soft water and delivered crisp to your door.",
    image: "/images/app/step-3.webp",
    alt: "SpinZo app live order status timeline showing Pickup Completed, Processing, Ready for Delivery, and Delivered",
    accentBg: "bg-[#FFB324] text-[#160C28]",
  },
];

export const HowItWorks = () => {
  const appDownloadUrl = useTrackedUrl(
    "https://spinzonow.onelink.me/SVxb/89uz4xf3",
    {
      deep_link_value: "SPINZO100",
    }
  );

  return (
    <section
      id="how-it-works"
      className="py-12 lg:py-24 bg-[#140A26] text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Centered High-Contrast Header (Pronto / Snabbit Style) */}
        <div className="text-left sm:text-center max-w-2xl sm:mx-auto mb-8 lg:mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7C3AED]/25 border border-[#C4B5FD]/25 font-spec text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.09em] text-[#C4B5FD] mb-3.5">
            <DeviceMobileIcon size={15} weight="duotone" />
            HOW IT WORKS
          </span>
          <h2 className="text-[28px] sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.035em] leading-[1.04] text-white font-display mb-3">
            Fresh clothes in{" "}
            <em className="font-editorial font-normal italic text-[#10E5B2]">
              3 simple
            </em>{" "}
            taps.
          </h2>
          <p className="text-[14.5px] lg:text-[16px] text-[#CBD5E1] leading-[1.58]">
            No phone calls, no hidden charges, and zero guesswork. See exactly how easy it is on the SpinZo app.
          </p>
        </div>

        {/* 3 Real SpinZo Mobile App Screen Cards (Snap Carousel on Mobile, 3-Col Grid on Desktop) */}
        <div className="flex lg:grid lg:grid-cols-3 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-px-4 gap-4 lg:gap-7 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 pb-4 lg:pb-0 no-scrollbar mb-8 lg:mb-12">
          {APP_STEPS.map((item, idx) => (
            <motion.article
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.48, delay: idx * 0.06, ease: STUDIO_EASE }}
              className="w-[82vw] sm:w-[58vw] lg:w-auto shrink-0 snap-start rounded-[28px] bg-white/[0.06] border border-white/12 p-5 sm:p-6 flex flex-col justify-between overflow-hidden"
            >
              {/* Top Step Copy */}
              <div className="mb-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-spec text-xs font-extrabold uppercase tracking-[0.1em] text-[#C4B5FD]">
                    {item.step}
                  </span>
                  <span
                    className={`font-spec text-[10.5px] font-extrabold uppercase tracking-[0.06em] px-2.5 py-0.5 rounded-full ${item.accentBg}`}
                  >
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-xl sm:text-[22px] font-extrabold text-white font-display tracking-[-0.025em] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-[13.5px] sm:text-[14px] text-[#CBD5E1] leading-[1.55]">
                  {item.detail}
                </p>
              </div>

              {/* Real SpinZo App Phone Frame */}
              <div className="relative aspect-[3/4.2] w-full rounded-[22px] overflow-hidden bg-[#F5F2FB] border border-white/15 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.45)]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 80vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Quick In-Section Store Download CTA */}
        <div className="max-w-md mx-auto">
          <AppPlatformLinks
            appDownloadUrl={appDownloadUrl}
            variant="dark"
            contextLabel="How It Works"
          />
        </div>
      </div>
    </section>
  );
};
