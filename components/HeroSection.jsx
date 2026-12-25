"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { toast } from "sonner";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import {
  CheckIcon,
  CopyIcon,
  StarIcon,
  SparkleIcon,
  ScalesIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react";
import { useTrackedUrl } from "../lib/useTrackedUrl";
import { trackCouponCopy } from "../lib/deviceRouting";
import { DEFAULT_INTENT, resolveHeroContext } from "../lib/intentMatch";
import { HydroWaveCanvas } from "./HydroWaveCanvas";
import { STUDIO_EASE } from "./MotionPrimitives";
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
      return `30-min pickup · Back crisp by ~${formatted} today`;
    }
    if (hour >= 15 && hour < 22) {
      return "30-min pickup open · Back fresh tomorrow morning";
    }
    return "Hub opens 8:00 AM · 30-min doorstep pickup across South Bangalore";
  } catch {
    return "30-min doorstep pickup · 6–8 hr express return";
  }
}

export const HeroSection = () => {
  const [copied, setCopied] = useState(false);
  const [heroIntent, setHeroIntent] = useState(DEFAULT_INTENT);
  const [returnPreview, setReturnPreview] = useState(
    "30-min doorstep pickup · 6–8 hr express return"
  );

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

  useEffect(() => {
    setReturnPreview(getIstReturnPreview());
    if (typeof window === "undefined") return;
    const { intent } = resolveHeroContext(window.location.search);
    setHeroIntent(intent);
  }, []);

  const appDownloadUrl = useTrackedUrl(
    "https://spinzonow.onelink.me/SVxb/89uz4xf3",
    {
      deep_link_value: "SPINZO100",
    }
  );

  const handleCopyCode = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("SPINZO100").catch(() => {});
    }
    trackCouponCopy("SPINZO100", "hero_docket");
    setCopied(true);
    toast.success("Code SPINZO100 copied — get ₹300 off on your first 3 orders (₹100 off each)!");
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#FAF8F3] text-[#160C28]"
    >
      {/* =====================================================================
          MOBILE (<md): CLEAN SPLIT-STACK NAMASTE HERO (ZERO TEXT OVER HANDS!)
          Upper 52svh shows the smiling uniformed partner doing Namaste + full
          SpinZo polo branding completely uncovered; lower Deep Obsidian floor
          holds the headline, Google Play & App Store badges, and 4.8★ proof.
      ===================================================================== */}
      <div className="md:hidden relative w-full bg-[#120822] text-[#FAF8F3] flex flex-col overflow-hidden">
        {/* Top Uncovered Namaste Partner Portrait */}
        <div className="relative w-full h-[50svh] min-h-[370px] max-h-[470px] overflow-hidden">
          <motion.div
            initial={{ scale: 1.03 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.1, ease: STUDIO_EASE }}
            className="absolute inset-0"
          >
            <Image
              src="/images/spinzo-mobile-hero-namaste-bangalore.jpg"
              alt="Smiling uniformed SpinZo garment care partner in royal-purple SpinZo polo welcoming customers with Namaste"
              fill
              preload={true}
              sizes="100vw"
              className="object-cover object-[center_14%]"
            />
          </motion.div>

          {/* Subtle Top Navbar Vignette + Short Bottom Blend into Obsidian */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(18,8,34,0.42) 0%, rgba(18,8,34,0.0) 20%, rgba(18,8,34,0.0) 72%, rgba(18,8,34,0.85) 92%, #120822 100%)",
            }}
          />
        </div>

        {/* Lower Clean Obsidian Floor — Zero Overlap with Namaste Hands */}
        <div className="relative z-10 px-5 -mt-5 pb-7">
          {/* 1. Live Service Eyebrow */}
          <div className="mb-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1E1233] border border-white/18 shadow-sm">
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10E5B2] opacity-80" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#10E5B2]" />
              </span>
              <span className="font-spec text-[10.5px] font-bold uppercase tracking-[0.13em] text-[#FAF8F3]">
                30-MIN PICKUP · BACK IN 6 HOURS
              </span>
            </span>
          </div>

          {/* 2. Clear Display Headline */}
          <h1 className="font-editorial text-[44px] sm:text-[50px] font-normal leading-[0.96] tracking-[-0.02em] text-[#FAF8F3] mb-2">
            Fresh laundry,
            <br />
            <em className="italic text-[#C4B5FD]">back in</em> 6 hours.
          </h1>

          {/* 3. Concise Promise */}
          <p className="text-[13.5px] leading-[1.48] text-[#FAF8F3]/80 max-w-[34ch] mb-4.5">
            Washed alone in soft water &amp; steam-ironed. Doorstep pickup across South Bangalore.
          </p>

          {/* 4. Industry-Standard Google Play + App Store Badges ONLY */}
          <AppPlatformLinks
            appDownloadUrl={appDownloadUrl}
            variant="dark"
            contextLabel="Hero Mobile"
            className="mb-4"
          />

          {/* 5. Offer Code Pill */}
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={handleCopyCode}
              aria-label="Copy code SPINZO100 for ₹300 off first 3 orders"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/16 font-spec text-[11px] font-bold text-[#C4B5FD] hover:text-white transition-colors"
            >
              <SparkleIcon size={13} weight="duotone" className="text-[#FFB324]" />
              <span>{copied ? "COPIED!" : "SPINZO100 · ₹300 OFF FIRST 3 ORDERS"}</span>
              {copied ? <CheckIcon size={12} weight="bold" className="text-[#10E5B2]" /> : <CopyIcon size={12} />}
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================================
          TABLET & DESKTOP (md+): PRONTO-INSPIRED 2-COLUMN NAMASTE HERO
          Left: Headline, 1-line subhead, Play Store & App Store ONLY, 4.8★ stats
          Right: Uncropped Uniformed SpinZo Partner Doing Namaste (face + hands visible!)
      ===================================================================== */}
      <div className="hidden md:block relative">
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

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-6 pb-12 lg:pb-14">
          <div className="grid grid-cols-12 gap-7 lg:gap-12 items-center">
            {/* Left Column (7 cols) */}
            <div className="col-span-7 text-left">
              {/* Live IST Ribbon */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: STUDIO_EASE }}
                className="inline-flex items-center gap-2.5 px-3.5 lg:px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md shadow-[0_4px_16px_-4px_rgba(20,10,38,0.08),0_0_0_1px_rgba(124,58,237,0.12)] mb-4 lg:mb-5"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10E5B2] opacity-80" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#059669]" />
                </span>
                <span className="text-xs lg:text-[13px] font-bold text-[#160C28]">
                  {returnPreview}
                </span>
              </motion.div>

              <h1 className="text-[40px] lg:text-[58px] xl:text-[64px] font-extrabold tracking-[-0.04em] leading-[1.0] lg:leading-[0.98] text-[#160C28] font-display mb-3.5 lg:mb-4">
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
                className="text-[18px] text-[#4A4252] leading-[1.58] max-w-[50ch] mb-7"
              >
                {heroIntent.subhead}
              </motion.p>

              {/* Store Badges ONLY (Pronto / TossIt Discipline) */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: STUDIO_EASE }}
                className="max-w-md mb-6"
              >
                <AppPlatformLinks
                  appDownloadUrl={appDownloadUrl}
                  variant="light"
                  contextLabel="Hero Desktop"
                />
              </motion.div>

              {/* Offer Code Pill */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.28, ease: STUDIO_EASE }}
                className="flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label="Copy promo code SPINZO100 for ₹300 off first 3 orders"
                  className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-[0_2px_10px_-2px_rgba(20,10,38,0.08),0_0_0_1px_rgba(124,58,237,0.18)] hover:shadow-[0_4px_14px_-2px_rgba(124,58,237,0.22),0_0_0_1px_rgba(124,58,237,0.34)] transition-all"
                >
                  <SparkleIcon size={15} weight="duotone" className="text-[#FFB324]" />
                  <span className="font-spec text-[11px] font-bold text-[#4A4252]">
                    ₹300 OFF FIRST 3 ORDERS:
                  </span>
                  <span className="font-spec text-xs font-extrabold text-[#7C3AED]">
                    {copied ? "COPIED!" : "SPINZO100"}
                  </span>
                  {copied ? (
                    <CheckIcon size={13} weight="bold" className="text-[#059669]" />
                  ) : (
                    <CopyIcon size={13} className="text-[#78717E] group-hover:text-[#7C3AED]" />
                  )}
                </button>
              </motion.div>
            </div>

            {/* Right Column (5 cols): Uncropped Uniformed SpinZo Partner Doing Namaste */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: STUDIO_EASE }}
              className="col-span-5 relative"
            >
              <div className="relative rounded-[34px] p-3 bg-white shadow-[0_28px_64px_-16px_rgba(20,10,38,0.22),0_0_0_1px_rgba(124,58,237,0.08)]">
                <div className="relative aspect-[4/4.6] w-full rounded-[24px] overflow-hidden bg-[#F3EEFF]">
                  <Image
                    src="/images/spinzo-mobile-hero-namaste-bangalore.jpg"
                    alt="Smiling uniformed SpinZo garment care partner in royal-purple SpinZo polo shirt welcoming customers with Namaste"
                    fill
                    preload={true}
                    sizes="42vw"
                    className="object-cover object-[center_16%]"
                  />
                  <div className="hidden lg:block pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#120822]/65 via-[#120822]/15 to-transparent" />

                  <div className="hidden lg:flex absolute inset-x-3.5 bottom-3.5 rounded-[18px] bg-white/94 backdrop-blur-md p-3.5 shadow-[0_12px_28px_-6px_rgba(20,10,38,0.24)] items-center justify-between gap-3">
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
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Smooth Embla Trust Ticker */}
      <div className="bg-white border-y border-[#ECE7DF] py-3 overflow-hidden">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {[...TRUST_MARQUEE, ...TRUST_MARQUEE].map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className="shrink-0 flex items-center gap-5 px-5"
              >
                <span className={`font-spec text-[11px] font-bold uppercase tracking-[0.08em] whitespace-nowrap ${item.accent}`}>
                  {item.label}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#D8D0E4]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
