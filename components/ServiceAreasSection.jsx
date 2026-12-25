"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPinIcon,
  CaretRightIcon,
  TimerIcon,
  LightningIcon,
  TruckIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from "@phosphor-icons/react";
import { SERVICE_LOCATIONS } from "@/lib/locations";
import { STUDIO_EASE } from "./MotionPrimitives";

const TRUST_HIGHLIGHTS = [
  { icon: TimerIcon, label: "30-minute doorstep pickup" },
  { icon: LightningIcon, label: "6–8 hour express delivery" },
  { icon: TruckIcon, label: "Free pickup & delivery" },
  { icon: CheckCircleIcon, label: "Live order tracking" },
];

export const ServiceAreasSection = () => {
  return (
    <section
      id="service-areas"
      className="py-12 lg:py-20 bg-[#F4F0FA] border-y border-[#E6DDF5] text-[#160C28]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: STUDIO_EASE }}
          className="text-center max-w-2xl mx-auto mb-7 lg:mb-10"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#7C3AED] border border-[#7C3AED]/15 font-spec text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.09em] mb-3.5">
            <MapPinIcon size={15} weight="fill" />
            SERVING {SERVICE_LOCATIONS.length} SOUTH BANGALORE AREAS
          </span>
          <h2 className="text-[28px] sm:text-4xl lg:text-[42px] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#160C28] font-display mb-2.5">
            Laundry Pickup &amp; Delivery{" "}
            <em className="font-editorial font-normal italic text-[#7C3AED]">
              Near You
            </em>
          </h2>
          <p className="text-[14.5px] sm:text-[15.5px] text-[#4A4252] leading-[1.6]">
            Tap your neighborhood to see pickup times and local details. Our riders cover all major apartments, homes, and PGs across South Bangalore.
          </p>
        </motion.div>

        {/* Clean 20-Neighborhood Pill Cloud */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 max-w-5xl mx-auto mb-7 lg:mb-9">
          {SERVICE_LOCATIONS.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="group inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-white hover:bg-[#7C3AED] border border-[#E2D9F3] hover:border-[#7C3AED] text-xs sm:text-[13.5px] font-bold text-[#160C28] hover:text-white shadow-[0_2px_8px_-2px_rgba(20,10,38,0.06)] transition-all"
            >
              <span>{loc.name}</span>
              <CaretRightIcon
                size={13}
                weight="bold"
                className="text-[#7C3AED] group-hover:text-white transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          ))}
        </div>

        {/* Bottom Micro-Trust Strip + Full Map Link */}
        <div className="flex flex-col items-center gap-5 pt-6 border-t border-[#E2D9F3]">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#3F4E6B]"
                >
                  <Icon size={16} weight="duotone" className="text-[#7C3AED]" />
                  <span>{item.label}</span>
                </span>
              );
            })}
          </div>

          <Link
            href="/service-areas"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#7C3AED] hover:underline"
          >
            <span>Explore all {SERVICE_LOCATIONS.length} service areas &amp; pincodes</span>
            <ArrowRightIcon size={13} weight="bold" />
          </Link>
        </div>
      </div>
    </section>
  );
};

