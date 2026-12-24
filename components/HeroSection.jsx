"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, LayoutGroup, useMotionValue, useSpring, useTransform } from "framer-motion";
import NumberFlow from "@number-flow/react";
import { toast } from "sonner";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  DeviceMobileIcon,
  StarIcon,
  MapPinIcon,
  SparkleIcon,
  TimerIcon,
  ScalesIcon,
  ShieldCheckIcon,
  TagIcon,
  CaretDownIcon,
} from "@phosphor-icons/react";
import { useTrackedUrl } from "../lib/useTrackedUrl";
import { trackBookingConversion, trackCouponCopy } from "../lib/deviceRouting";
import { HERO_AREAS, DEFAULT_INTENT, resolveHeroContext } from "../lib/intentMatch";
import { HydroWaveCanvas } from "./HydroWaveCanvas";
import { Magnetic, SPRING_SNAPPY, STUDIO_EASE } from "./MotionPrimitives";

const TRUST_MARQUEE = [
  { label: "1 Order = 1 Dedicated Solo Drum", accent: "text-[#0F52FF]" },
  { label: "Reclaim 4+ Hours Every Weekend", accent: "text-[#059669]" },
  { label: "Live Digital Weighing at Your Door", accent: "text-[#0F52FF]" },
  { label: "6–8 Hour Same-Day Express Return", accent: "text-[#D97706]" },
  { label: "Crisp Hangers or Ready-to-Wear Fold", accent: "text-[#059669]" },
  { label: "Pay Per Order · Zero Wallet Lock-In", accent: "text-[#0F52FF]" },
  { label: "BTM · HSR · Koramangala · Kudlu · Jayanagar · JP Nagar", accent: "text-[#08142C]" },
];

function getIstReturnPreview() {
  try {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const istNow = new Date(utcMs + 5.5 * 3600000);
    const hour = istNow.getHours();
    if (hour >= 8 && hour < 15) {
      const target = new Date(istNow.getTime() + 7 * 3600000);
      const formatted = target.toLocaleTimeString("en-IN", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      return `Book now · Hanging crisp by ~${formatted} today`;
    }
    if (hour >= 15 && hour < 22) {
      return "Evening pickup open · Fresh on your doorstep tomorrow morning";
    }
    return "Hub opens 8:00 AM · Reserve the first South Bangalore pickup run";
  } catch {
    return "30-min doorstep pickup · 6–8 hr express return";
  }
}

export const HeroSection = () => {
  const [copied, setCopied] = useState(false);
  const [islandOpen, setIslandOpen] = useState(false);
  const [pulseIdx, setPulseIdx] = useState(0);
  const [selectedAreaSlug, setSelectedAreaSlug] = useState("btm-layout");
  const [heroIntent, setHeroIntent] = useState(DEFAULT_INTENT);
  const [returnPreview, setReturnPreview] = useState(
    "30-min doorstep pickup · 6–8 hr express return"
  );

  const visualCardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardRotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 200,
    damping: 26,
  });
  const cardRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 200,
    damping: 26,
  });
  const badgeX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 24,
  });
  const badgeY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 24,
  });

  const [emblaRef] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "start" },
    [
      AutoScroll({
        speed: 0.9,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  // Dynamic Google Ads message-match (?utm_term=, ?q=, ?area=) + IST express clock
  useEffect(() => {
    setReturnPreview(getIstReturnPreview());
    if (typeof window === "undefined") return;
    const { intent, areaSlug } = resolveHeroContext(window.location.search);
    setHeroIntent(intent);
    if (areaSlug) {
      setSelectedAreaSlug(areaSlug);
    } else {
      try {
        const saved = sessionStorage.getItem("spinzo_selected_area");
        if (saved && HERO_AREAS.some((a) => a.slug === saved)) {
          setSelectedAreaSlug(saved);
        }
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  // Cycle Dynamic Island live pulse copy on mobile (paused while expanded or hidden)
  useEffect(() => {
    if (islandOpen) return;
    const id = setInterval(() => {
      if (!document.hidden) setPulseIdx((prev) => (prev + 1) % 3);
    }, 3600);
    return () => clearInterval(id);
  }, [islandOpen]);

  const selectedArea =
    HERO_AREAS.find((a) => a.slug === selectedAreaSlug) || HERO_AREAS[0];
  const etaMinutes = parseInt(selectedArea?.shortEta, 10) || 25;

  const mobilePulseLines = [
    `Riders live in ${selectedArea.name} · ${selectedArea.shortEta} pickup`,
    "4 solo express drums left in this wave",
    "14 bags picked up nearby this morning",
  ];

  const webAppUrl = useTrackedUrl("https://spinzo.in/", {
    area: selectedArea.slug,
    intent: heroIntent.id,
    coupon: "SPINZO300",
  });
  const appDownloadUrl = useTrackedUrl(
    "https://spinzonow.onelink.me/SVxb/89uz4xf3",
    {
      deep_link_value: "SPINZO300",
      af_adset: selectedArea.slug,
    }
  );

  const handleSelectArea = (area) => {
    setSelectedAreaSlug(area.slug);
    try {
      sessionStorage.setItem("spinzo_selected_area", area.slug);
      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", "select_neighborhood", {
          area_slug: area.slug,
          area_name: area.name,
          eta: area.eta,
        });
      }
    } catch {
      // Ignore storage/analytics errors
    }
  };

  const handleCopyCode = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("SPINZO300").catch(() => {});
    }
    trackCouponCopy("SPINZO300", "hero_docket");
    setCopied(true);
    toast.success("Code SPINZO300 copied — welcome perk auto-applied at checkout.");
    setTimeout(() => setCopied(false), 2400);
  };

  const handleVisualMove = (e) => {
    const rect = visualCardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleVisualLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#FAF8F3] text-[#08142C]"
    >
      {/* Interactive 60fps Silk Hydro-Wave Backdrop */}
      <HydroWaveCanvas
        variant="light"
        className="absolute inset-0 w-full h-full opacity-95"
      />

      {/* Subtle warm sunlight radial glow top-left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,179,36,0.16)_0%,rgba(250,248,243,0)_68%)]"
      />
      {/* Cool fresh hydro glow right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-24 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(15,82,255,0.12)_0%,rgba(250,248,243,0)_68%)]"
      />

      {/* =====================================================================
          MOBILE & TABLET (<lg): BESPOKE EDITORIAL HERO + DYNAMIC ISLAND PULSE
          Everything — sunlit photo, H1, live FOMO wave, 1-row zone chips,
          primary CTA & View Rates — locked inside the very first 390x844 view.
      ===================================================================== */}
      <div className="lg:hidden relative z-10 px-4 sm:px-6 pt-1 pb-7">
        {/* 1. Tappable iOS Dynamic Island Live Neighborhood Pulse */}
        <LayoutGroup id="mobile-live-island">
          <div className="flex justify-center mb-3">
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 400, damping: 32, mass: 0.8 }}
              className={`bg-[#07142E] text-white border border-white/14 shadow-[0_12px_28px_-6px_rgba(7,20,46,0.42)] overflow-hidden ${
                islandOpen ? "w-full rounded-[24px] p-4" : "rounded-full px-3.5 py-2"
              }`}
            >
              <button
                type="button"
                onClick={() => setIslandOpen((o) => !o)}
                className="w-full flex items-center justify-between gap-2.5 text-left"
                aria-expanded={islandOpen}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10E5B2] opacity-80" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10E5B2]" />
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={pulseIdx}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="text-[11.5px] font-bold text-white/95 truncate"
                    >
                      {mobilePulseLines[pulseIdx]}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="font-spec text-[10.5px] font-extrabold text-[#10E5B2] bg-[#10E5B2]/15 px-2 py-0.5 rounded-full">
                    <NumberFlow value={etaMinutes} suffix="m" />
                  </span>
                  <CaretDownIcon
                    size={12}
                    weight="bold"
                    className={`text-white/60 transition-transform duration-200 ${islandOpen ? "rotate-180" : ""}`}
                  />
                </div>
              </button>

              <AnimatePresence>
                {islandOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.2 }}
                    className="mt-3 pt-3 border-t border-white/12 space-y-3"
                  >
                    <div className="flex items-center justify-between text-[11px] text-[#CBD5E1]">
                      <span>{returnPreview}</span>
                      <span className="font-spec font-bold text-[#FFB324]">SOLO DRUM</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/12 overflow-hidden">
                      <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#0F52FF] to-[#10E5B2]" />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-[#94A3B8]">
                        Current {selectedArea.name} express batch: <strong className="text-white">78% full</strong>
                      </span>
                      <a
                        href={webAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackBookingConversion("Mobile Island Reserve Slot", { area: selectedArea.slug })}
                        className="px-3 py-1.5 rounded-full bg-[#10E5B2] text-[#064E3B] text-[11px] font-extrabold whitespace-nowrap"
                      >
                        Claim Slot →
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </LayoutGroup>

        {/* 2. Full-Bleed Sunlit Editorial Photo Hero Card with Anchored H1 */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: STUDIO_EASE }}
          className="relative h-[268px] sm:h-[310px] w-full rounded-[26px] overflow-hidden shadow-[0_20px_48px_-14px_rgba(7,20,46,0.28)] mb-3.5"
        >
          <Image
            src="/images/hero-doorstep.jpg"
            alt="Freshly laundered and steam-pressed cotton shirts on wooden hangers beside a canvas laundry bag in South Bangalore"
            fill
            preload={true}
            sizes="100vw"
            className="object-cover object-[center_32%]"
          />
          {/* Rich Editorial Scrim for Razor-Sharp Type Legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07142E]/92 via-[#07142E]/35 to-[#07142E]/10"
          />

          {/* Top Bar Inside Photo: Social Proof + Solo Drum Trust */}
          <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#07142E]/78 backdrop-blur-md border border-white/15 text-white font-spec text-[10px] font-bold">
              <StarIcon size={12} weight="fill" className="text-[#FFB324]" />
              10,000+ FRESH LOADS
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#10E5B2]/92 text-[#064E3B] font-spec text-[10px] font-extrabold">
              1 ORDER = 1 DRUM
            </span>
          </div>

          {/* Bottom Anchored Headline Over Photo */}
          <div className="absolute inset-x-4 bottom-4 text-left">
            <h1 className="text-[31px] sm:text-[38px] font-extrabold tracking-[-0.035em] leading-[1.03] text-white font-display mb-1.5">
              Fresh clothes in hours,{" "}
              <em className="font-editorial font-normal italic text-[#10E5B2] pr-0.5">
                never
              </em>{" "}
              mixed with a stranger&apos;s.
            </h1>
            <p className="text-[13px] sm:text-[14px] text-white/86 leading-[1.45] max-w-[36ch]">
              Leave a bag by the door before coffee. Back on hangers by dinner — weighed live at your door.
            </p>
          </div>
        </motion.div>

        {/* 3. 1-Row Swipeable South Bangalore Zone Chips (Zero-Typing Micro-Commitment) */}
        <div className="mb-3">
          <div className="flex items-center justify-between px-1 mb-1.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#08142C]">
              <MapPinIcon size={13} weight="fill" className="text-[#0F52FF]" />
              Tap your area for live pickup ETA
            </span>
            <span className="font-spec text-[10.5px] font-bold text-[#059669]">
              ~<NumberFlow value={etaMinutes} suffix=" min" />
            </span>
          </div>
          <div className="flex overflow-x-auto snap-x snap-mandatory scroll-px-4 gap-1.5 -mx-4 px-4 pb-1 no-scrollbar">
            {HERO_AREAS.map((area) => {
              const isActive = selectedArea.slug === area.slug;
              return (
                <button
                  key={`mob-${area.slug}`}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectArea(area)}
                  className={`shrink-0 snap-start px-3.5 py-2 rounded-full text-xs font-bold transition-all ${
                    isActive
                      ? "bg-[#0F52FF] text-white shadow-[0_6px_16px_-4px_rgba(15,82,255,0.5)]"
                      : "bg-white text-[#08142C] border border-[#E4E8F0]"
                  }`}
                >
                  <span>{area.name}</span>
                  <span
                    className={`ml-1.5 font-spec text-[10px] ${
                      isActive ? "text-[#10E5B2]" : "text-[#475569]"
                    }`}
                  >
                    {area.shortEta}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Thumb-Zone Action Stack (Primary Cobalt CTA + Rates Escape Hatch + Welcome Code) */}
        <div className="space-y-2.5">
          <a
            href={webAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackBookingConversion("Hero Mobile Primary CTA", {
                area: selectedArea.slug,
                intent: heroIntent.id,
              })
            }
            className="spinzo-btn-primary w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[14.5px] font-extrabold whitespace-nowrap"
          >
            <span>
              Schedule {selectedArea.shortEta} Pickup in {selectedArea.name}
            </span>
            <ArrowRightIcon size={16} weight="bold" className="shrink-0" />
          </a>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full bg-white text-[#08142C] border border-[#E4E8F0] shadow-xs text-xs font-extrabold hover:border-[#0F52FF] hover:text-[#0F52FF] transition-colors whitespace-nowrap"
            >
              <TagIcon size={14} weight="duotone" className="text-[#0F52FF]" />
              <span>View Rate Card →</span>
            </Link>

            <button
              type="button"
              onClick={handleCopyCode}
              aria-label="Copy first-order promo code SPINZO300"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#EDF5FF] text-[#0F52FF] border border-[#0F52FF]/15 text-xs font-extrabold whitespace-nowrap"
            >
              <SparkleIcon size={14} weight="fill" className="text-[#FFB324] shrink-0" />
              <span className="font-spec text-[11px]">
                {copied ? "COPIED!" : "CODE: SPINZO300"}
              </span>
              {copied ? <CheckIcon size={13} weight="bold" /> : <CopyIcon size={13} />}
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================================
          DESKTOP (lg+): APPROVED 7:5 ASYMMETRIC EDITORIAL SHOWCASE (UNTOUCHED)
      ===================================================================== */}
      <div className="hidden lg:block relative z-10 max-w-7xl mx-auto px-8 pt-6 pb-14">
        {/* Live IST Express Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: STUDIO_EASE }}
          className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md shadow-[0_4px_16px_-4px_rgba(7,20,46,0.08),0_0_0_1px_rgba(15,82,255,0.10)] mb-5"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10E5B2] opacity-80" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#059669]" />
          </span>
          <span className="text-[13px] font-bold text-[#08142C]">
            {returnPreview}
          </span>
        </motion.div>

        {/* 7 : 5 Asymmetric Editorial + Kinetic Showcase */}
        <div className="grid grid-cols-12 gap-12 items-center">
          {/* Left Column (7 cols) */}
          <div className="col-span-7 text-left">
            <h1 className="text-[60px] font-extrabold tracking-[-0.04em] leading-[0.98] text-[#08142C] font-display mb-3.5">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, ease: STUDIO_EASE }}
                >
                  Fresh clothes in hours,
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, delay: 0.08, ease: STUDIO_EASE }}
                >
                  <em className="font-editorial font-normal italic text-[#0F52FF] tracking-[-0.01em] pr-1">
                    never
                  </em>{" "}
                  mixed with a stranger&apos;s.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: STUDIO_EASE }}
              className="text-[17px] text-[#3F4E6B] leading-[1.56] max-w-[54ch] mb-5"
            >
              {heroIntent.subhead}
            </motion.p>

            {/* Tactile Interactive South Bangalore Neighborhood Selector */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: STUDIO_EASE }}
              className="spinzo-card rounded-[24px] p-4 max-w-xl mb-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#E4E8F0]">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#08142C]">
                  <MapPinIcon size={16} weight="duotone" className="text-[#0F52FF]" />
                  <span>Choose your neighborhood for live pickup ETA</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-spec text-[11px] font-bold text-[#064E3B] bg-[#D1FAE5] px-2.5 py-0.5 rounded-full">
                  <TimerIcon size={13} weight="bold" />
                  <NumberFlow value={etaMinutes} suffix=" min" />
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {HERO_AREAS.map((area) => {
                  const isActive = selectedArea.slug === area.slug;
                  return (
                    <button
                      key={area.slug}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleSelectArea(area)}
                      className={`relative px-3 py-2.5 rounded-[14px] text-left transition-colors ${
                        isActive
                          ? "text-white"
                          : "bg-[#FAF8F3] text-[#08142C] hover:bg-[#EDF5FF]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-area-pill"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-[14px] bg-gradient-to-br from-[#2563FF] to-[#0038D6] shadow-[0_6px_16px_-4px_rgba(15,82,255,0.5)]"
                        />
                      )}
                      <span className="relative z-10 flex items-center justify-between gap-1">
                        <span className="text-xs font-bold truncate">{area.name}</span>
                        <span
                          className={`font-spec text-[10px] font-semibold shrink-0 ${
                            isActive ? "text-[#10E5B2]" : "text-[#475569]"
                          }`}
                        >
                          {area.shortEta}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Primary Magnetic Cobalt CTA + First-Order Ticket + Native App */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: STUDIO_EASE }}
              className="max-w-xl space-y-3.5"
            >
              <div className="flex items-center gap-3">
                <Magnetic className="flex-1">
                  <a
                    href={webAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackBookingConversion("Hero Schedule Pickup Primary", {
                        area: selectedArea.slug,
                        intent: heroIntent.id,
                      })
                    }
                    className="spinzo-btn-primary w-full inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-[15.5px] font-bold"
                  >
                    <span>
                      Schedule {selectedArea.eta} Pickup in {selectedArea.name}
                    </span>
                    <ArrowRightIcon size={18} weight="bold" className="shrink-0" />
                  </a>
                </Magnetic>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label="Copy first-order promo code SPINZO300"
                  className="group inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white shadow-[0_2px_10px_-2px_rgba(7,20,46,0.08),0_0_0_1px_rgba(15,82,255,0.16)] hover:shadow-[0_4px_14px_-2px_rgba(15,82,255,0.22),0_0_0_1px_rgba(15,82,255,0.32)] transition-all"
                >
                  <SparkleIcon size={15} weight="duotone" className="text-[#FFB324]" />
                  <span className="font-spec text-[11px] font-semibold uppercase tracking-[0.05em] text-[#3F4E6B]">
                    FIRST-ORDER CODE:
                  </span>
                  <span className="font-spec text-xs font-bold text-[#0F52FF]">
                    {copied ? "COPIED!" : "SPINZO300"}
                  </span>
                  {copied ? (
                    <CheckIcon size={14} weight="bold" className="text-[#059669]" />
                  ) : (
                    <CopyIcon size={14} className="text-[#64748B] group-hover:text-[#0F52FF]" />
                  )}
                </button>

                <a
                  href={appDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-appsflyer-link="true"
                  onClick={() => trackBookingConversion("Hero Download App Inline")}
                  className="store-download-btn inline-flex items-center gap-1.5 text-[13px] font-bold text-[#08142C] hover:text-[#0F52FF] transition-colors"
                >
                  <DeviceMobileIcon size={17} weight="duotone" className="text-[#0F52FF]" />
                  <span>Get SpinZo App (iOS &amp; Android) →</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column (5 cols) */}
          <motion.div
            ref={visualCardRef}
            onPointerMove={handleVisualMove}
            onPointerLeave={handleVisualLeave}
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: STUDIO_EASE }}
            style={{ perspective: 1100 }}
            className="col-span-5 relative"
          >
            <motion.div
              style={{ rotateX: cardRotateX, rotateY: cardRotateY }}
              className="relative rounded-[34px] p-3 bg-white shadow-[0_28px_64px_-16px_rgba(7,20,46,0.22),0_0_0_1px_rgba(15,82,255,0.08)]"
            >
              <div className="relative aspect-[4/4.35] w-full rounded-[24px] overflow-hidden bg-[#EDF5FF]">
                <Image
                  src="/images/hero-doorstep.jpg"
                  alt="Freshly laundered and steam-pressed cotton shirts on wooden hangers beside a structured canvas laundry bag at a sunlit South Bangalore apartment doorway"
                  fill
                  preload={true}
                  sizes="42vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#07142E]/55 via-[#07142E]/10 to-transparent" />

                <div className="absolute inset-x-3.5 bottom-3.5 rounded-[18px] bg-white/94 backdrop-blur-md p-3.5 shadow-[0_12px_28px_-6px_rgba(7,20,46,0.24)] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-[12px] bg-[#0F52FF] text-white flex items-center justify-center shrink-0">
                      <ScalesIcon size={19} weight="duotone" />
                    </span>
                    <div>
                      <p className="text-xs font-extrabold text-[#08142C] leading-tight">
                        Weighed Live at Your Door
                      </p>
                      <p className="font-spec text-[10.5px] text-[#3F4E6B] mt-0.5">
                        1 ORDER = 1 SOLO DRUM · ZERO MIX-UPS
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D1FAE5] text-[#064E3B] font-spec text-[10px] font-bold">
                    <ShieldCheckIcon size={13} weight="fill" />
                    2X COVER
                  </span>
                </div>
              </div>

              {/* Single Refined Floating Social Proof Pill */}
              <motion.div
                style={{ x: badgeX, y: badgeY }}
                className="flex items-center gap-2.5 absolute -top-4 -left-5 px-4 py-2.5 rounded-2xl bg-[#07142E] text-white shadow-[0_16px_32px_-8px_rgba(7,20,46,0.45),0_0_0_1px_rgba(255,255,255,0.12)]"
              >
                <span className="w-8 h-8 rounded-xl bg-[#FFB324]/18 text-[#FFB324] flex items-center justify-center">
                  <StarIcon size={18} weight="fill" />
                </span>
                <div>
                  <div className="font-spec text-[10px] uppercase tracking-[0.08em] text-[#94A3B8]">
                    SOUTH BENGALURU
                  </div>
                  <div className="font-spec text-xs font-bold text-white flex items-center gap-1.5">
                    <span>10,000+ FRESH LOADS</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10E5B2]" />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Embla Auto-Scroll Smooth Trust Marquee */}
      <div className="relative z-10 border-y border-[#08142C]/8 bg-white/85 backdrop-blur-sm py-3 lg:py-3.5 overflow-hidden marquee-mask">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {[...TRUST_MARQUEE, ...TRUST_MARQUEE].map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className="shrink-0 grow-0 inline-flex items-center gap-4 lg:gap-5 px-4 lg:px-5 whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#0F52FF]" />
                <span className={`text-xs sm:text-[13px] font-bold tracking-[-0.01em] ${item.accent}`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
