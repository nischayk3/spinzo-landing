"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import NumberFlow from "@number-flow/react";
import { toast } from "sonner";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  StarIcon,
  MapPinIcon,
  SparkleIcon,
  TimerIcon,
  ScalesIcon,
  ShieldCheckIcon,
  CaretDownIcon,
  XIcon,
} from "@phosphor-icons/react";
import { useTrackedUrl } from "../lib/useTrackedUrl";
import { trackBookingConversion, trackCouponCopy } from "../lib/deviceRouting";
import { HERO_AREAS, DEFAULT_INTENT, resolveHeroContext } from "../lib/intentMatch";
import { HydroWaveCanvas } from "./HydroWaveCanvas";
import { Magnetic, SPRING_SNAPPY, STUDIO_EASE } from "./MotionPrimitives";
import { AppPlatformLinks } from "./AppPlatformLinks";

const TRUST_MARQUEE = [
  { label: "1 Order = 1 Machine · Never Mixed", accent: "text-[#7C3AED]" },
  { label: "Save 4+ Hours Every Weekend", accent: "text-[#059669]" },
  { label: "Weighed Live at Your Door", accent: "text-[#7C3AED]" },
  { label: "6–8 Hour Same-Day Express", accent: "text-[#D97706]" },
  { label: "Crisp Hangers or Neat Fold", accent: "text-[#059669]" },
  { label: "Pay Per Order · No Wallet Lock-In", accent: "text-[#7C3AED]" },
  { label: "BTM · HSR · Koramangala · Kudlu · Jayanagar · JP Nagar", accent: "text-[#160C28]" },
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
  const [areaSheetOpen, setAreaSheetOpen] = useState(false);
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

  const selectedArea =
    HERO_AREAS.find((a) => a.slug === selectedAreaSlug) || HERO_AREAS[0];
  const etaMinutes = parseInt(selectedArea?.shortEta, 10) || 25;

  const webAppUrl = useTrackedUrl("https://spinzo.in/", {
    area: selectedArea.slug,
    intent: heroIntent.id,
    coupon: "SPINZO100",
  });
  const appDownloadUrl = useTrackedUrl(
    "https://spinzonow.onelink.me/SVxb/89uz4xf3",
    {
      deep_link_value: "SPINZO100",
      af_adset: selectedArea.slug,
    }
  );

  const handleSelectArea = (area) => {
    setSelectedAreaSlug(area.slug);
    setAreaSheetOpen(false);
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
      navigator.clipboard.writeText("SPINZO100").catch(() => {});
    }
    trackCouponCopy("SPINZO100", "hero_docket");
    setCopied(true);
    toast.success("Code SPINZO100 copied — get ₹300 off on your first 3 orders (₹100 off each)!");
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
      className="relative overflow-hidden bg-[#FAF8F3] text-[#160C28]"
    >
      {/* =====================================================================
          MOBILE & TABLET (<lg): FULL-BLEED EDITORIAL COVER + CLEAN PLATFORM FLOOR
          Sunlit garments above, seamless Deep Obsidian (#120822) below,
          crisp area selector pill, and unified Play Store / App Store / Web App CTAs.
      ===================================================================== */}
      <div className="lg:hidden relative min-h-[90svh] w-full bg-[#120822] text-[#FAF8F3] flex flex-col justify-end overflow-hidden">
        {/* Full-Bleed Edge-to-Edge Editorial Photograph */}
        <motion.div
          initial={{ scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: STUDIO_EASE }}
          className="absolute inset-0"
        >
          <Image
            src="/images/spinzo-mobile-hero-editorial-bangalore.jpg"
            alt="Sunlit steam-pressed ivory linen midi dress with SpinZo violet tag, oatmeal cotton kurta, and charcoal shirt hanging on matte walnut hangers in Bangalore morning light"
            fill
            preload={true}
            sizes="100vw"
            className="object-cover object-top"
          />
        </motion.div>

        {/* Smooth Top Vignette + Seamless Obsidian Floor Merge */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(18,8,34,0.46) 0%, rgba(18,8,34,0.0) 16%, rgba(18,8,34,0.0) 46%, rgba(18,8,34,0.68) 60%, #120822 74%, #120822 100%)",
          }}
        />

        {/* Bottom-Weighted Editorial Typography & Clean Action Floor */}
        <div className="relative z-10 px-5 pt-72 sm:pt-80 pb-7">
          {/* 1. Crisp Frosted Live-Service Eyebrow */}
          <div className="mb-3">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#120822]/78 backdrop-blur-md border border-white/18 shadow-sm">
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10E5B2] opacity-80" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#10E5B2]" />
              </span>
              <span className="font-spec text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF8F3]">
                30-MIN PICKUP · BACK IN 6 HOURS
              </span>
            </span>
          </div>

          {/* 2. Giant Editorial Display Serif Headline */}
          <h1 className="font-editorial text-[46px] sm:text-[54px] font-normal leading-[0.96] tracking-[-0.02em] text-[#FAF8F3] mb-2.5 drop-shadow-[0_4px_16px_rgba(18,8,34,0.55)]">
            Fresh laundry,
            <br />
            <em className="italic text-[#C4B5FD]">back in</em> 6 hours.
          </h1>

          {/* 3. Clear One-Line Promise */}
          <p className="text-[14px] leading-[1.5] text-[#FAF8F3]/82 max-w-[34ch] mb-4.5">
            Washed alone in soft water &amp; steam-ironed. Doorstep pickup across South Bangalore.
          </p>

          {/* 4. Tactile Frosted Area & Live ETA Bar */}
          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 mb-4 rounded-2xl bg-white/[0.07] border border-white/14 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setAreaSheetOpen(true)}
              className="flex items-center gap-2 min-w-0 text-left"
            >
              <MapPinIcon size={15} weight="fill" className="text-[#C4B5FD] shrink-0" />
              <span className="text-[14.5px] font-bold text-[#FAF8F3] truncate inline-flex items-center gap-1">
                <span>{selectedArea.name}</span>
                <CaretDownIcon size={13} weight="bold" className="text-[#FAF8F3]/70" />
              </span>
            </button>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="inline-flex items-center gap-1.5 font-spec text-[11.5px] font-bold text-[#10E5B2]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10E5B2]" />
                <NumberFlow value={etaMinutes} suffix=" min" />
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                aria-label="Copy code SPINZO100 for ₹300 off first 3 orders"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.10] border border-white/16 font-spec text-[10px] font-bold text-[#C4B5FD] hover:text-white transition-colors"
              >
                <span>{copied ? "COPIED" : "SPINZO100"}</span>
                {copied ? <CheckIcon size={10} weight="bold" /> : <CopyIcon size={10} />}
              </button>
            </div>
          </div>

          {/* 5. Unified Multi-Platform Cluster: Google Play + App Store + Highlighted Centered Web App */}
          <AppPlatformLinks
            appDownloadUrl={appDownloadUrl}
            webAppUrl={webAppUrl}
            variant="dark"
            highlightWeb={true}
            contextLabel="Hero Mobile"
            areaSlug={selectedArea.slug}
          />
        </div>

        {/* Native Obsidian Neighborhood Bottom Sheet */}
        <AnimatePresence>
          {areaSheetOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setAreaSheetOpen(false)}
                className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
              />
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 360, damping: 34 }}
                className="fixed inset-x-0 bottom-0 z-50 rounded-t-[28px] bg-[#120822] border-t border-white/15 px-5 pt-3 pb-8 text-[#FAF8F3] shadow-2xl"
              >
                <div className="w-10 h-1 rounded-full bg-white/20 mx-auto mb-4" />
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-spec text-[10px] uppercase tracking-[0.14em] text-[#C4B5FD]">
                      SOUTH BANGALORE ROUTES
                    </p>
                    <h2 className="font-display text-lg font-bold text-[#FAF8F3]">
                      Choose your neighborhood
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAreaSheetOpen(false)}
                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#FAF8F3]"
                    aria-label="Close neighborhood selector"
                  >
                    <XIcon size={16} weight="bold" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {HERO_AREAS.map((area) => {
                    const isActive = area.slug === selectedArea.slug;
                    return (
                      <button
                        key={`sheet-${area.slug}`}
                        type="button"
                        onClick={() => handleSelectArea(area)}
                        className={`flex items-center justify-between px-3.5 py-3 rounded-2xl text-left border transition-colors ${
                          isActive
                            ? "bg-[#7C3AED] border-[#8B5CF6] text-white"
                            : "bg-white/[0.05] border-white/10 text-[#FAF8F3] hover:bg-white/10"
                        }`}
                      >
                        <span className="text-xs font-bold truncate">{area.name}</span>
                        <span className={`font-spec text-[10.5px] font-bold shrink-0 ${isActive ? "text-[#10E5B2]" : "text-[#C4B5FD]"}`}>
                          {area.shortEta}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* =====================================================================
          DESKTOP (lg+): APPROVED 7:5 ASYMMETRIC EDITORIAL SHOWCASE (UNTOUCHED)
      ===================================================================== */}
      <div className="hidden lg:block relative">
        <HydroWaveCanvas
          variant="light"
          className="absolute inset-0 w-full h-full opacity-90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,179,36,0.14)_0%,rgba(250,248,243,0)_68%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 -right-24 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.12)_0%,rgba(250,248,243,0)_68%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-8 pt-6 pb-14">
          {/* Live IST Express Ribbon */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: STUDIO_EASE }}
            className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md shadow-[0_4px_16px_-4px_rgba(20,10,38,0.08),0_0_0_1px_rgba(124,58,237,0.10)] mb-5"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10E5B2] opacity-80" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#059669]" />
            </span>
            <span className="text-[13px] font-bold text-[#160C28]">
              {returnPreview}
            </span>
          </motion.div>

          {/* 7 : 5 Asymmetric Editorial + Kinetic Showcase */}
          <div className="grid grid-cols-12 gap-12 items-center">
            {/* Left Column (7 cols) */}
            <div className="col-span-7 text-left">
              <h1 className="text-[60px] font-extrabold tracking-[-0.04em] leading-[0.98] text-[#160C28] font-display mb-3.5">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.72, ease: STUDIO_EASE }}
                  >
                    Fresh clothes in 6 hours,
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.72, delay: 0.08, ease: STUDIO_EASE }}
                  >
                    <em className="font-editorial font-normal italic text-[#7C3AED] tracking-[-0.01em] pr-1">
                      never
                    </em>{" "}
                    mixed with anyone else&apos;s.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: STUDIO_EASE }}
                className="text-[17px] text-[#4A4252] leading-[1.56] max-w-[54ch] mb-5"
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
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#E8E3D9]">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#160C28]">
                    <MapPinIcon size={16} weight="duotone" className="text-[#7C3AED]" />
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
                            : "bg-[#FAF8F3] text-[#160C28] hover:bg-[#F3EEFF]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="hero-area-pill"
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 rounded-[14px] bg-[#7C3AED] shadow-[0_6px_16px_-4px_rgba(124,58,237,0.45)]"
                          />
                        )}
                        <span className="relative z-10 flex items-center justify-between gap-1">
                          <span className="text-xs font-bold truncate">{area.name}</span>
                          <span
                            className={`font-spec text-[10px] font-semibold shrink-0 ${
                              isActive ? "text-[#10E5B2]" : "text-[#78717E]"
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

              {/* Primary Magnetic SpinZo Violet CTA + Store Badges + Code */}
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

                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-spec text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#64748B]">
                      ₹300 OFF FIRST 3 ORDERS
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      aria-label="Copy promo code SPINZO100 for ₹300 off first 3 orders"
                      className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white shadow-[0_2px_10px_-2px_rgba(20,10,38,0.08),0_0_0_1px_rgba(124,58,237,0.16)] hover:shadow-[0_4px_14px_-2px_rgba(124,58,237,0.22),0_0_0_1px_rgba(124,58,237,0.32)] transition-all"
                    >
                      <SparkleIcon size={14} weight="duotone" className="text-[#FFB324]" />
                      <span className="font-spec text-[10.5px] font-semibold uppercase tracking-[0.05em] text-[#4A4252]">
                        CODE:
                      </span>
                      <span className="font-spec text-xs font-bold text-[#7C3AED]">
                        {copied ? "COPIED!" : "SPINZO100"}
                      </span>
                      {copied ? (
                        <CheckIcon size={13} weight="bold" className="text-[#059669]" />
                      ) : (
                        <CopyIcon size={13} className="text-[#78717E] group-hover:text-[#7C3AED]" />
                      )}
                    </button>
                  </div>

                  <AppPlatformLinks
                    appDownloadUrl={appDownloadUrl}
                    webAppUrl={webAppUrl}
                    variant="light"
                    contextLabel="Hero Desktop"
                    areaSlug={selectedArea.slug}
                  />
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
                className="relative rounded-[34px] p-3 bg-white shadow-[0_28px_64px_-16px_rgba(20,10,38,0.22),0_0_0_1px_rgba(124,58,237,0.08)]"
              >
                <div className="relative aspect-[4/4.35] w-full rounded-[24px] overflow-hidden bg-[#F3EEFF]">
                  <Image
                    src="/images/spinzo-doorstep-laundry-pickup-bangalore.jpg"
                    alt="Freshly laundered and steam-pressed cotton shirts on wooden hangers beside a structured canvas laundry bag at a sunlit South Bangalore apartment doorway"
                    fill
                    preload={true}
                    sizes="42vw"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#120822]/55 via-[#120822]/10 to-transparent" />

                  <div className="absolute inset-x-3.5 bottom-3.5 rounded-[18px] bg-white/94 backdrop-blur-md p-3.5 shadow-[0_12px_28px_-6px_rgba(20,10,38,0.24)] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-[12px] bg-[#7C3AED] text-white flex items-center justify-center shrink-0">
                        <ScalesIcon size={19} weight="duotone" />
                      </span>
                      <div>
                        <p className="text-xs font-extrabold text-[#160C28] leading-tight">
                          Weighed Live at Your Door
                        </p>
                        <p className="font-spec text-[10.5px] text-[#4A4252] mt-0.5">
                          1 ORDER = 1 MACHINE · NEVER MIXED
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D1FAE5] text-[#064E3B] font-spec text-[10px] font-bold">
                      <ShieldCheckIcon size={13} weight="fill" />
                      DAMAGE COVER
                    </span>
                  </div>
                </div>

                {/* Single Refined Floating Social Proof Pill */}
                <motion.div
                  style={{ x: badgeX, y: badgeY }}
                  className="flex items-center gap-2.5 absolute -top-4 -left-5 px-4 py-2.5 rounded-2xl bg-[#120822] text-white shadow-[0_16px_32px_-8px_rgba(20,10,38,0.45),0_0_0_1px_rgba(255,255,255,0.12)]"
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
      </div>

      {/* Embla Auto-Scroll Smooth Trust Marquee */}
      <div className="relative z-10 border-y border-[#160C28]/8 bg-white/85 backdrop-blur-sm py-3 lg:py-3.5 overflow-hidden marquee-mask">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {[...TRUST_MARQUEE, ...TRUST_MARQUEE].map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className="shrink-0 grow-0 inline-flex items-center gap-4 lg:gap-5 px-4 lg:px-5 whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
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
