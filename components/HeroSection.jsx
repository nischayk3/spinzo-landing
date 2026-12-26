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
  SparkleIcon,
} from "@phosphor-icons/react";
import { useTrackedUrl } from "../lib/useTrackedUrl";
import { trackCouponCopy } from "../lib/deviceRouting";
import { DEFAULT_INTENT, resolveHeroContext } from "../lib/intentMatch";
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
      className="relative overflow-hidden bg-[#120822] text-[#FAF8F3]"
    >
      {/* =====================================================================
          MOBILE (<md): FULL-BLEED DOCUMENTARY NAMASTE HERO (FADED OBSIDIAN)
          Upper 52svh shows the candid Bengaluru SpinZo partner doing Namaste
          with zero text overlapping his hands; bottom edge feathers seamlessly
          into #120822 obsidian behind the headline & Play Store / App Store CTAs.
      ===================================================================== */}
      <div className="md:hidden relative w-full bg-[#120822] text-[#FAF8F3] flex flex-col overflow-hidden">
        <div className="relative w-full h-[52svh] min-h-[380px] max-h-[490px] overflow-hidden">
          <motion.div
            initial={{ scale: 1.03 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.1, ease: STUDIO_EASE }}
            className="absolute inset-0"
          >
            <Image
              src="/images/spinzo-hero-flagship-namaste-bangalore.jpg"
              alt="Confident SpinZo garment-care specialist in a royal-purple SpinZo polo welcoming customers with Namaste inside SpinZo's modern Bengaluru laundry studio"
              fill
              preload={true}
              sizes="100vw"
              className="object-cover object-[88%_14%]"
            />
          </motion.div>

          {/* Tight Top Navbar Vignette + Multi-Stop Eased Bottom Feather into #120822 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(18,8,34,0.48) 0%, rgba(18,8,34,0.14) 14%, rgba(18,8,34,0.0) 24%, rgba(18,8,34,0.0) 70%, rgba(18,8,34,0.42) 82%, rgba(18,8,34,0.88) 93%, #120822 100%)",
            }}
          />
        </div>

        {/* Lower Clean Obsidian Floor — Zero Overlap with Namaste Hands */}
        <div className="relative z-10 px-5 -mt-4 pb-7">
          <div className="mb-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/16 backdrop-blur-md shadow-sm">
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10E5B2] opacity-80" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#10E5B2]" />
              </span>
              <span className="font-spec text-[10.5px] font-bold uppercase tracking-[0.13em] text-[#FAF8F3]">
                30-MIN PICKUP · BACK IN 6 HOURS
              </span>
            </span>
          </div>

          <h1 className="font-editorial text-[44px] sm:text-[50px] font-normal leading-[0.96] tracking-[-0.02em] text-[#FAF8F3] mb-2">
            Fresh laundry,
            <br />
            <em className="italic text-[#C4B5FD]">back in</em> 6 hours.
          </h1>

          <p className="text-[13.5px] leading-[1.5] text-[#FAF8F3]/78 max-w-[34ch] mb-4.5">
            Washed alone in soft water &amp; steam-ironed. Doorstep pickup across South Bangalore.
          </p>

          <AppPlatformLinks
            appDownloadUrl={appDownloadUrl}
            variant="dark"
            contextLabel="Hero Mobile"
            className="mb-4"
          />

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
          IPAD & DESKTOP (md+): CINEMATIC FULL-BLEED FADED OBSIDIAN HERO (ZERO BOX!)
          16:9 candid documentary Namaste photo spans edge-to-edge with the
          partner naturally framed on the right third, dissolving leftward into
          #120822 obsidian via a multi-stop eased horizontal + bottom scrim.
      ===================================================================== */}
      <div className="hidden md:flex relative min-h-[620px] lg:min-h-[700px] xl:min-h-[740px] w-full bg-[#120822] items-center overflow-hidden">
        {/* Full-Bleed Edge-to-Edge 16:9 Candid Documentary Photograph */}
        <motion.div
          initial={{ scale: 1.03 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.25, ease: STUDIO_EASE }}
          className="pointer-events-none absolute inset-0"
        >
          <Image
            src="/images/spinzo-hero-flagship-namaste-bangalore.jpg"
            alt="Confident SpinZo garment-care specialist in a royal-purple SpinZo polo welcoming customers with Namaste inside SpinZo's modern Bengaluru laundry studio"
            fill
            preload={true}
            sizes="100vw"
            className="object-cover object-[76%_20%] lg:object-[68%_20%]"
          />
        </motion.div>

        {/* Eased Multi-Stop Horizontal Scrim (Dense Behind Left Copy -> Invisible Over Right Partner) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #120822 0%, rgba(18,8,34,0.96) 24%, rgba(18,8,34,0.82) 38%, rgba(18,8,34,0.46) 50%, rgba(18,8,34,0.12) 62%, rgba(18,8,34,0.0) 74%)",
          }}
        />

        {/* Tight Top Navbar Scrim + Subtle Bottom Edge Feather */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(18,8,34,0.58) 0%, rgba(18,8,34,0.18) 12%, rgba(18,8,34,0.0) 24%, rgba(18,8,34,0.0) 82%, rgba(18,8,34,0.65) 95%, #120822 100%)",
          }}
        />

        {/* Subtle Atmospheric Purple Ambient Glow on Far Left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.22)_0%,rgba(18,8,34,0)_70%)]"
        />

        {/* Foreground Content Container (Left 52% Safe Zone) */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-16 lg:pt-28 lg:pb-20">
          <div className="max-w-[370px] lg:max-w-[580px] text-left">
            {/* Live IST Express Ribbon */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: STUDIO_EASE }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.09] backdrop-blur-md border border-white/18 mb-5"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10E5B2] opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10E5B2]" />
              </span>
              <span className="text-xs lg:text-[13px] font-bold text-[#FAF8F3]">
                {returnPreview}
              </span>
            </motion.div>

            {/* Editorial Display Headline */}
            <h1 className="text-[44px] lg:text-[58px] xl:text-[64px] font-extrabold tracking-[-0.04em] leading-[1.0] lg:leading-[0.98] text-[#FAF8F3] font-display mb-4 drop-shadow-[0_2px_16px_rgba(18,8,34,0.55)]">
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
                  <em className="font-editorial font-normal italic text-[#C4B5FD] tracking-[-0.01em] pr-1">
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
              className="text-[15.5px] lg:text-[17.5px] text-[#FAF8F3]/80 leading-[1.58] max-w-[46ch] mb-7"
            >
              {heroIntent.subhead}
            </motion.p>

            {/* Store Badges ONLY — Frosted Glass on Obsidian */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: STUDIO_EASE }}
              className="max-w-md mb-5"
            >
              <AppPlatformLinks
                appDownloadUrl={appDownloadUrl}
                variant="dark"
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
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.09] hover:bg-white/[0.16] border border-white/18 backdrop-blur-md transition-all"
              >
                <SparkleIcon size={15} weight="duotone" className="text-[#FFB324]" />
                <span className="font-spec text-[11px] font-bold text-[#FAF8F3]/80">
                  ₹300 OFF FIRST 3 ORDERS:
                </span>
                <span className="font-spec text-xs font-extrabold text-[#C4B5FD] group-hover:text-white">
                  {copied ? "COPIED!" : "SPINZO100"}
                </span>
                {copied ? (
                  <CheckIcon size={13} weight="bold" className="text-[#10E5B2]" />
                ) : (
                  <CopyIcon size={13} className="text-white/60 group-hover:text-white" />
                )}
              </button>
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
