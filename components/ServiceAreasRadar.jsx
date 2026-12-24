"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import NumberFlow from "@number-flow/react";
import {
  ArrowRightIcon,
  MapPinIcon,
  TimerIcon,
  RadioIcon,
} from "@phosphor-icons/react";
import { SERVICE_LOCATIONS } from "@/lib/locations";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";
import { HydroWaveCanvas } from "./HydroWaveCanvas";
import { Magnetic, SPRING_SNAPPY } from "./MotionPrimitives";

// Synchronized with HERO_AREAS ETAs & pincodes (400x340 true-aspect SVG coordinates)
const RADAR_ZONES = [
  { slug: "btm-layout", name: "BTM Layout", pin: "560068", etaMin: 25, x: 40, y: 50, dist: "1.2 km" },
  { slug: "hsr-layout", name: "HSR Layout", pin: "560102", etaMin: 27, x: 64, y: 56, dist: "2.4 km" },
  { slug: "koramangala", name: "Koramangala", pin: "560034", etaMin: 24, x: 56, y: 31, dist: "3.1 km" },
  { slug: "kudlu", name: "Kudlu", pin: "560068", etaMin: 26, x: 74, y: 74, dist: "3.6 km" },
  { slug: "jayanagar", name: "Jayanagar", pin: "560041", etaMin: 29, x: 24, y: 38, dist: "4.2 km" },
  { slug: "jp-nagar", name: "JP Nagar", pin: "560078", etaMin: 32, x: 26, y: 66, dist: "4.0 km" },
  { slug: "bellandur", name: "Bellandur", pin: "560103", etaMin: 28, x: 82, y: 46, dist: "5.1 km" },
  { slug: "silk-board", name: "Silk Board", pin: "560068", etaMin: 18, x: 55, y: 76, dist: "0.8 km" },
];

export const ServiceAreasRadar = () => {
  const [activeSlug, setActiveSlug] = useState("btm-layout");
  const activeZone =
    RADAR_ZONES.find((z) => z.slug === activeSlug) || RADAR_ZONES[0];

  const webAppUrl = useTrackedUrl("https://spinzo.in/", {
    area: activeZone.slug,
    coupon: "SPINZO300",
  });

  return (
    <section className="py-8 sm:py-16 lg:py-20 px-4 sm:px-6 bg-white">
      <div className="relative max-w-7xl mx-auto rounded-[24px] sm:rounded-[40px] bg-[#6D28D9] bg-gradient-to-br from-[#7C3AED] via-[#6D28D9] to-[#3B0764] text-white overflow-hidden shadow-[0_32px_72px_-16px_rgba(124,58,237,0.42)] surface-grain">
        <HydroWaveCanvas
          variant="cobalt"
          className="absolute inset-0 w-full h-full opacity-70"
        />

        <div className="relative z-10 px-4 py-8 sm:px-10 sm:py-16 lg:px-14 lg:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            {/* Left Column (6 cols): Interactive Neighborhood Picker + Live Telemetry */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/14 border border-white/20 font-spec text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.08em] text-[#10E5B2] mb-3.5">
                <RadioIcon size={14} weight="bold" />
                LIVE SOUTH BENGALURU DISPATCH RADAR
              </span>
              <h2 className="text-[28px] sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.035em] leading-[1.04] font-display mb-3 lg:mb-4">
                {SERVICE_LOCATIONS.length} neighborhoods,{" "}
                <em className="font-editorial font-normal italic text-[#10E5B2]">
                  one
                </em>{" "}
                central Silk Board hub.
              </h2>
              <p className="text-[14.5px] sm:text-[15px] text-white/84 leading-[1.6] mb-5 lg:mb-6 max-w-xl">
                Tap a zone to inspect rider distance and median pickup ETA from our BTM 1st Stage / Silk Board dispatch hub.
              </p>

              {/* Interactive Zone Chips (1-Row Horizontal Scroll on Mobile, Wrapped on Desktop) */}
              <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto sm:overflow-visible no-scrollbar scroll-px-4 gap-1.5 sm:gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 mb-5 sm:mb-7">
                {RADAR_ZONES.map((zone) => {
                  const isActive = zone.slug === activeZone.slug;
                  return (
                    <button
                      key={zone.slug}
                      type="button"
                      onClick={() => setActiveSlug(zone.slug)}
                      className={`shrink-0 relative px-3.5 py-2 rounded-full text-xs font-bold transition-colors ${
                        isActive
                          ? "text-[#160C28]"
                          : "bg-white/12 text-white hover:bg-white/22 border border-white/15"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="radar-zone-pill"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-white shadow-md"
                        />
                      )}
                      <span className="relative z-10">{zone.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Zone Telemetry Readout */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 p-3 sm:p-4 rounded-2xl bg-[#140A26]/45 backdrop-blur-md border border-white/15 mb-5 sm:mb-6">
                <div>
                  <div className="font-spec text-[9px] sm:text-[10px] uppercase tracking-[0.06em] text-white/65">
                    MEDIAN PICKUP
                  </div>
                  <div className="font-spec text-lg sm:text-2xl font-extrabold text-[#10E5B2] mt-0.5 flex items-baseline gap-1">
                    <NumberFlow value={activeZone.etaMin} suffix="m" />
                  </div>
                </div>
                <div>
                  <div className="font-spec text-[9px] sm:text-[10px] uppercase tracking-[0.06em] text-white/65">
                    HUB DISTANCE
                  </div>
                  <div className="font-spec text-lg sm:text-2xl font-extrabold text-white mt-0.5">
                    {activeZone.dist}
                  </div>
                </div>
                <div>
                  <div className="font-spec text-[9px] sm:text-[10px] uppercase tracking-[0.06em] text-white/65">
                    PINCODE
                  </div>
                  <div className="font-spec text-lg sm:text-2xl font-extrabold text-[#FFB324] mt-0.5">
                    {activeZone.pin}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <Magnetic className="w-full sm:w-auto">
                  <a
                    href={webAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackBookingConversion("Radar Schedule Pickup", {
                        area: activeZone.slug,
                      })
                    }
                    className="spinzo-btn-light w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-extrabold"
                  >
                    <span>Book Pickup in {activeZone.name}</span>
                    <ArrowRightIcon size={16} weight="bold" />
                  </a>
                </Magnetic>
                <Link
                  href="/service-areas"
                  className="text-xs font-bold text-white/90 hover:text-[#10E5B2] transition-colors text-center sm:text-left"
                >
                  Full coverage map →
                </Link>
              </div>
            </div>

            {/* Right Column (6 cols): Stylized Animated Vector Radar Map */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3.4] w-full rounded-[28px] bg-[#140A26]/70 backdrop-blur-md border border-white/18 overflow-hidden shadow-[0_24px_54px_-12px_rgba(20,10,38,0.55)]">
                {/* True-aspect coordinate grid & circular radar rings */}
                <svg
                  viewBox="0 0 400 340"
                  preserveAspectRatio="xMidYMid meet"
                  className="absolute inset-0 w-full h-full"
                >
                  {[80, 160, 240, 320].map((vx) => (
                    <line key={`vx-${vx}`} x1={vx} y1="0" x2={vx} y2="340" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  ))}
                  {[68, 136, 204, 272].map((vy) => (
                    <line key={`vy-${vy}`} x1="0" y1={vy} x2="400" y2={vy} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  ))}

                  {/* True circular radar rings centered on Hub (200, 184) */}
                  {[56, 108, 160].map((r) => (
                    <circle
                      key={r}
                      cx="200"
                      cy="184"
                      r={r}
                      fill="none"
                      stroke="rgba(16,229,178,0.18)"
                      strokeWidth="1.2"
                      strokeDasharray="5 5"
                    />
                  ))}

                  {/* Animated dispatch arc from Hub (200, 184) to Active Zone */}
                  <motion.path
                    key={activeZone.slug}
                    d={`M 200 184 Q ${(200 + activeZone.x * 4) / 2} ${Math.min(184, activeZone.y * 3.4) - 34} ${activeZone.x * 4} ${activeZone.y * 3.4}`}
                    fill="none"
                    stroke="#10E5B2"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                  />
                </svg>

                {/* Hub Pin (Silk Board / BTM 1st Stage) */}
                <div
                  style={{ left: "50%", top: "54%" }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
                >
                  <span className="relative flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFB324] opacity-75" />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-[#FFB324] border-2 border-[#140A26]" />
                  </span>
                  <span className="mt-1 px-2 py-0.5 rounded-full bg-[#140A26]/90 border border-[#FFB324]/40 font-spec text-[9px] font-bold text-[#FFB324] whitespace-nowrap">
                    SPINZO HUB
                  </span>
                </div>

                {/* Clickable Zone Nodes */}
                {RADAR_ZONES.map((zone) => {
                  const isActive = zone.slug === activeZone.slug;
                  return (
                    <button
                      key={zone.slug}
                      type="button"
                      onClick={() => setActiveSlug(zone.slug)}
                      style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group flex flex-col items-center focus:outline-none"
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                          isActive
                            ? "bg-[#10E5B2] scale-125 ring-4 ring-[#10E5B2]/35"
                            : "bg-white/65 group-hover:bg-white group-hover:scale-110"
                        }`}
                      />
                      <span
                        className={`mt-1 px-2 py-0.5 rounded-full font-spec text-[9px] font-bold whitespace-nowrap transition-colors ${
                          isActive
                            ? "bg-[#10E5B2] text-[#064E3B] shadow-md"
                            : "bg-[#140A26]/75 text-white/80 group-hover:text-white"
                        }`}
                      >
                        {zone.name.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}

                {/* Bottom Radar HUD */}
                <div className="absolute inset-x-3.5 bottom-3.5 px-3.5 py-2.5 rounded-xl bg-[#140A26]/85 backdrop-blur-md border border-white/12 flex items-center justify-between gap-2 font-spec text-[10.5px]">
                  <span className="inline-flex items-center gap-1.5 text-white font-semibold">
                    <MapPinIcon size={14} weight="fill" className="text-[#10E5B2]" />
                    {activeZone.name} · {activeZone.pin}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#10E5B2] font-bold">
                    <TimerIcon size={13} weight="bold" />
                    {activeZone.etaMin} MIN PICKUP
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* All 20 Neighborhood SEO Directory Links (1-Row Horizontal Scroll on Mobile, Wrapped on Desktop) */}
          <div className="mt-7 lg:mt-10 pt-6 lg:pt-8 border-t border-white/15">
            <div className="font-spec text-[10px] sm:text-[10.5px] font-bold uppercase tracking-[0.1em] text-white/70 mb-3">
              ALL {SERVICE_LOCATIONS.length} SERVED SOUTH BENGALURU NEIGHBORHOODS:
            </div>
            <div className="flex flex-nowrap lg:flex-wrap overflow-x-auto lg:overflow-visible no-scrollbar gap-1.5 lg:gap-2 -mx-4 px-4 lg:mx-0 lg:px-0 pb-1 lg:pb-0">
              {SERVICE_LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#160C28] text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <span>{loc.name}</span>
                  <span className="font-spec text-[10px] opacity-70">{loc.pincode}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
