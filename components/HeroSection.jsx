"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  ArrowRight,
  Star,
  ShieldCheck,
  Sparkles,
  Check,
  Copy,
  Smartphone,
  Truck,
  Scale,
  Droplets,
  PackageCheck,
  MapPin,
} from "lucide-react";
import { PhoneMockup } from "./PhoneMockup";
import { useTrackedUrl } from "../lib/useTrackedUrl";
import { trackBookingConversion } from "../lib/deviceRouting";
import { HERO_AREAS, DEFAULT_INTENT, resolveHeroContext } from "../lib/intentMatch";

const MARQUEE_ITEMS = [
  "Koramangala",
  "1 Order = 1 Machine",
  "BTM Layout",
  "RO-Softened Water",
  "HSR Layout",
  "Live Doorstep Weighing",
  "Jayanagar",
  "Zero Prepaid Wallet Traps",
  "JP Nagar",
  "2× Garment Protection",
  "Silk Board Hub",
  "Express 6–8 Hrs",
  "Bellandur",
  "Standard 12–24 Working Hrs",
];

export const HeroSection = () => {
  const [copied, setCopied] = useState(false);
  const [stageIdx, setStageIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [selectedAreaSlug, setSelectedAreaSlug] = useState(null);
  const [heroIntent, setHeroIntent] = useState(DEFAULT_INTENT);
  const heroRef = useRef(null);
  const inView = useInView(heroRef, { amount: 0.2 });

  // Dynamic Google Ads message-match (?utm_term=, ?q=, ?area=)
  useEffect(() => {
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

  const selectedArea = HERO_AREAS.find((a) => a.slug === selectedAreaSlug) || null;

  const webAppUrl = useTrackedUrl(
    "https://spinzo.in/",
    selectedArea
      ? { area: selectedArea.slug, intent: heroIntent.id }
      : { intent: heroIntent.id }
  );
  const appDownloadUrl = useTrackedUrl("https://spinzonow.onelink.me/SVxb/89uz4xf3");

  const liveStages = [
    {
      id: "pickup",
      label: "Pickup",
      icon: Truck,
      status: selectedArea
        ? `Rider active in ${selectedArea.name} · ~${selectedArea.eta} away`
        : "Rider Rohit assigned · 18–25 mins away",
      detail: selectedArea
        ? `Free doorstep pickup across ${selectedArea.name} · Zero surge fees`
        : "Dispatched from Silk Board Hub · Free doorstep pickup",
      metric: selectedArea ? selectedArea.eta : "30 min max",
      progress: 25,
    },
    {
      id: "weigh",
      label: "Door Weigh",
      icon: Scale,
      status: "Weighed live right at your flat door",
      detail: "Calibrated digital scale · Zero mystery warehouse weights",
      metric: "100% live",
      progress: 50,
    },
    {
      id: "wash",
      label: "Solo RO Wash",
      icon: Droplets,
      status: "Dedicated Drum #4 · RO-softened water",
      detail: "Zero mixing with strangers' clothes · pH-neutral bio detergent",
      metric: "0% mixing",
      progress: 75,
    },
    {
      id: "deliver",
      label: "At Door",
      icon: PackageCheck,
      status: "Crisp, folded & back at your doorstep",
      detail: "Express 6–8 hrs guaranteed · Standard 12–24 working hrs",
      metric: "2× cover",
      progress: 100,
    },
  ];

  useEffect(() => {
    if (!inView || paused) return;
    const timer = setInterval(() => {
      setStageIdx((prev) => (prev + 1) % 4);
    }, 3400);
    return () => clearInterval(timer);
  }, [inView, paused]);

  const handleSelectArea = (area) => {
    setSelectedAreaSlug(area.slug);
    setStageIdx(0);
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

  const handleCopyCode = async (e) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("SPINZO300").catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);

    try {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / window.innerWidth;
      const y = (rect.top + rect.height / 2) / window.innerHeight;
      const confetti = (await import("canvas-confetti")).default;
      confetti({
        particleCount: 32,
        spread: 55,
        startVelocity: 24,
        scalar: 0.75,
        origin: { x, y },
        colors: ["#994BFF", "#C89BFF", "#34D399", "#FBBF24", "#FFFFFF"],
        disableForReducedMotion: true,
      });
    } catch {
      // Confetti is progressive enhancement
    }
  };

  const activeStage = liveStages[stageIdx];
  const StageIcon = activeStage.icon;

  const primaryCtaText = selectedArea
    ? `Book ${selectedArea.eta} Pickup in ${selectedArea.name}`
    : `${heroIntent.ctaPrefix} · 30-Min Pickup`;

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative overflow-hidden bg-[#0D051B] text-white pt-20 pb-0 sm:pt-24 lg:pt-28"
    >
      {/* Subtle 60fps CSS Aurora Ambient Glows */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[340px] bg-[#994BFF]/28 rounded-full blur-3xl pointer-events-none animate-aurora will-change-transform" />
      <div className="absolute bottom-16 right-0 w-[300px] h-[300px] bg-fuchsia-600/18 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-8 w-full relative z-10 pb-10 sm:pb-14 lg:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: High-Converting Mobile-First Hero */}
          <div className="lg:col-span-7 text-left">
            {/* Dynamic Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] border border-white/15 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold text-purple-100 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{heroIntent.eyebrow}</span>
              <span className="text-white/25">·</span>
              <span className="inline-flex items-center gap-1 text-amber-300">
                <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                4.8
              </span>
            </div>

            {/* Iconic Non-Cliché H1 (Instant SSR LCP) */}
            <h1 className="text-[31px] sm:text-5xl lg:text-[56px] font-bold tracking-[-0.03em] leading-[1.06] text-white mb-3.5 font-display">
              Laundry you&apos;d actually trust
              <br />
              with your{" "}
              <span className="bg-gradient-to-r from-[#C89BFF] via-[#A965FF] to-[#F0D9FF] bg-clip-text text-transparent">
                good clothes.
              </span>
            </h1>

            <p className="text-[14px] sm:text-[17px] text-purple-100/80 leading-relaxed max-w-xl mb-5">
              {heroIntent.subhead}
            </p>

            {/* 1-Tap South Bangalore Neighborhood Selector (Instant Coverage & ETA Confirmation) */}
            <div className="mb-4 max-w-xl">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-purple-200/80">
                  <MapPin className="w-3.5 h-3.5 text-[#C89BFF]" />
                  Tap your area for live rider ETA
                </span>
                {selectedArea && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Active · Free pickup
                  </span>
                )}
              </div>
              <div className="flex gap-2 overflow-x-auto no-scrollbar snap-x pb-1">
                {HERO_AREAS.map((area) => {
                  const isActive = selectedAreaSlug === area.slug;
                  return (
                    <button
                      key={area.slug}
                      type="button"
                      onClick={() => handleSelectArea(area)}
                      className={`snap-start shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all duration-150 cursor-pointer ${
                        isActive
                          ? "bg-[#994BFF] border-[#C89BFF] text-white shadow-md shadow-purple-900/50"
                          : "bg-white/[0.06] border-white/15 text-purple-100 hover:bg-white/[0.12]"
                      }`}
                    >
                      <span>{area.name}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-md ${
                          isActive ? "bg-white/20 text-white" : "bg-white/10 text-purple-200"
                        }`}
                      >
                        {area.shortEta}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Single Personalized High-Impact Primary CTA */}
            <div className="max-w-lg mb-3.5">
              <motion.a
                href={webAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackBookingConversion("Hero Schedule Pickup Primary", {
                    area: selectedArea?.slug || "unselected",
                    intent: heroIntent.id,
                  })
                }
                whileTap={{ scale: 0.97 }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-4 text-[15px] sm:text-base font-bold text-white bg-[#994BFF] hover:bg-[#A862FF] shadow-[0_14px_34px_-8px_rgba(153,75,255,0.65)] transition-colors duration-200"
              >
                <span>{primaryCtaText}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </motion.a>
            </div>

            {/* Compact Single-Row Utility Strip: SPINZO300 Confetti Chip + Get the App */}
            <div className="max-w-lg flex items-center justify-between gap-2 rounded-2xl bg-white/[0.05] border border-white/12 px-3.5 py-2 mb-6">
              <div className="flex items-center gap-2 min-w-0">
                <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span className="text-xs text-purple-100 whitespace-nowrap">
                  <strong className="text-white">₹300 off</strong>
                  <span className="hidden sm:inline"> first order</span>
                </span>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#994BFF]/35 hover:bg-[#994BFF]/50 border border-[#C89BFF]/45 text-[11px] font-bold text-white transition-colors cursor-pointer shrink-0"
                  aria-label="Copy promo code SPINZO300"
                >
                  <span>{copied ? "Copied!" : "SPINZO300"}</span>
                  {copied ? (
                    <Check className="w-3 h-3 text-emerald-300" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </motion.button>
              </div>
              <a
                href={appDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-appsflyer-link="true"
                onClick={() => trackBookingConversion("Hero Download App Inline")}
                className="store-download-btn inline-flex items-center gap-1 text-xs font-bold text-[#C89BFF] hover:text-white transition-colors whitespace-nowrap shrink-0 pl-2 border-l border-white/15"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Get App</span>
              </a>
            </div>

            {/* Interactive Live Order Journey Card (iOS Live-Activity Aesthetic) */}
            <div
              className="rounded-3xl bg-white/[0.06] border border-white/15 backdrop-blur-md p-4 sm:p-5 max-w-xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-black/30 border border-white/10 mb-3.5">
                {liveStages.map((stage, i) => {
                  const isActive = i === stageIdx;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => {
                        setStageIdx(i);
                        setPaused(true);
                      }}
                      className={`relative py-2 px-1 rounded-xl text-[11px] sm:text-xs font-bold transition-colors cursor-pointer ${
                        isActive ? "text-white" : "text-purple-200/65 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-stage-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-[#994BFF] shadow-md shadow-purple-900/40"
                        />
                      )}
                      <span className="relative z-10">{stage.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeStage.id}-${selectedAreaSlug || "default"}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-start justify-between gap-3 mb-3.5"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-2xl bg-[#994BFF]/25 border border-[#C89BFF]/35 flex items-center justify-center shrink-0 text-[#DFC2FF]">
                      <StageIcon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm sm:text-[15px] font-bold text-white leading-snug">
                        {activeStage.status}
                      </p>
                      <p className="text-xs text-purple-200/80 mt-0.5 leading-relaxed">
                        {activeStage.detail}
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-bold text-emerald-300 whitespace-nowrap shrink-0">
                    {activeStage.metric}
                  </span>
                </motion.div>
              </AnimatePresence>

              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#994BFF] via-[#C89BFF] to-emerald-400 rounded-full origin-left"
                  animate={{ scaleX: activeStage.progress / 100 }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                />
              </div>
            </div>
          </div>

          {/* Right Column: Desktop 3-Phone Titanium Showcase */}
          <div className="hidden lg:flex lg:col-span-5 justify-center items-center relative overflow-visible">
            <div className="relative">
              <PhoneMockup />

              <div className="absolute -left-10 top-10 z-40 bg-white text-[#120624] rounded-2xl px-4 py-3 shadow-2xl flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Droplets className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-zinc-500">Water Quality</p>
                  <p className="text-sm font-bold">100% RO-Softened</p>
                </div>
              </div>

              <div className="absolute -right-6 bottom-16 z-40 bg-[#1B0B36]/95 backdrop-blur-md border border-white/15 text-white rounded-2xl px-4 py-3 shadow-2xl flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#994BFF] text-white flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-purple-200">Zero Mixing</p>
                  <p className="text-sm font-bold">1 Order = 1 Machine</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Zero-JS Infinite South Bangalore & Hygiene Marquee */}
      <div className="border-t border-white/10 bg-white/[0.03] py-3.5 overflow-hidden marquee-mask">
        <div className="flex w-max animate-marquee will-change-transform">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-3 px-4 text-xs sm:text-sm font-semibold text-purple-100/80 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#994BFF]" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
