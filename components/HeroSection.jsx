"use client";
import { useState, useEffect } from "react";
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
          UNIFIED RESPONSIVE HERO (<md mobile + md+ desktop):
          Single <picture> (768w WebP mobile / 1344w WebP desktop / JPG fallback)
          and single <h1> painting immediately at opacity: 1 with zero motion hide.
      ===================================================================== */}
      <div className="relative w-full bg-[#120822] text-[#FAF8F3] flex flex-col md:flex-row md:items-center md:min-h-[620px] lg:min-h-[700px] xl:min-h-[740px] overflow-hidden">
        {/* Hero Image Layer: Upper 52svh on Mobile, Full-Bleed Edge-to-Edge on Desktop */}
        <div className="relative w-full h-[52svh] min-h-[380px] max-h-[490px] md:absolute md:inset-0 md:h-full md:min-h-0 md:max-h-none md:pointer-events-none overflow-hidden">
          <picture className="block w-full h-full">
            <source
              media="(max-width: 767px)"
              srcSet="/images/spinzo-hero-flagship-namaste-bangalore-768w.webp"
              type="image/webp"
            />
            <source
              media="(min-width: 768px)"
              srcSet="/images/spinzo-hero-flagship-namaste-bangalore-1344w.webp"
              type="image/webp"
            />
            <img
              src="/images/spinzo-hero-flagship-namaste-bangalore.jpg"
              alt="Confident SpinZo garment-care specialist in a royal-purple SpinZo polo welcoming customers with Namaste inside SpinZo's modern Bengaluru laundry studio"
              width={1344}
              height={756}
              fetchPriority="high"
              loading="eager"
              decoding="sync"
              className="w-full h-full object-cover object-[88%_14%] md:object-[76%_20%] lg:object-[68%_20%]"
            />
          </picture>

          {/* Mobile (<md): Tight Top Navbar Vignette + Multi-Stop Eased Bottom Feather into #120822 */}
          <div
            aria-hidden="true"
            className="md:hidden pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(18,8,34,0.48) 0%, rgba(18,8,34,0.14) 14%, rgba(18,8,34,0.0) 24%, rgba(18,8,34,0.0) 70%, rgba(18,8,34,0.42) 82%, rgba(18,8,34,0.88) 93%, #120822 100%)",
            }}
          />

          {/* Desktop (md+): Eased Multi-Stop Horizontal Scrim (Dense Behind Left Copy -> Invisible Over Right Partner) */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #120822 0%, rgba(18,8,34,0.96) 24%, rgba(18,8,34,0.82) 38%, rgba(18,8,34,0.46) 50%, rgba(18,8,34,0.12) 62%, rgba(18,8,34,0.0) 74%)",
            }}
          />

          {/* Desktop (md+): Tight Top Navbar Scrim + Subtle Bottom Edge Feather */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(18,8,34,0.58) 0%, rgba(18,8,34,0.18) 12%, rgba(18,8,34,0.0) 24%, rgba(18,8,34,0.0) 82%, rgba(18,8,34,0.65) 95%, #120822 100%)",
            }}
          />

          {/* Desktop (md+): Subtle Atmospheric Purple Ambient Glow on Far Left */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.22)_0%,rgba(18,8,34,0)_70%)]"
          />
        </div>

        {/* Foreground Content Container */}
        <div className="relative z-10 w-full px-5 -mt-4 pb-7 md:mt-0 md:max-w-7xl md:mx-auto md:px-6 lg:px-8 md:pt-24 md:pb-16 lg:pt-28 lg:pb-20">
          <div className="md:max-w-[370px] lg:max-w-[580px] text-left">
            {/* Mobile (<md) Live Badge */}
            <div className="md:hidden mb-3">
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

            {/* Desktop (md+) Live IST Express Ribbon */}
            <div className="hidden md:inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.09] backdrop-blur-md border border-white/18 mb-5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10E5B2] opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10E5B2]" />
              </span>
              <span className="text-xs lg:text-[13px] font-bold text-[#FAF8F3]">
                {returnPreview}
              </span>
            </div>

            {/* Single Responsive Editorial Display Headline (Paints Immediately at opacity: 1) */}
            <h1 className="font-editorial md:font-display text-[44px] sm:text-[50px] md:text-[44px] lg:text-[58px] xl:text-[64px] font-normal md:font-extrabold leading-[0.96] md:leading-[1.0] lg:leading-[0.98] tracking-[-0.02em] md:tracking-[-0.04em] text-[#FAF8F3] mb-2 md:mb-4 md:drop-shadow-[0_2px_16px_rgba(18,8,34,0.55)]">
              <span className="md:hidden">
                Fresh laundry,
                <br />
                <em className="italic text-[#C4B5FD]">back in</em> 6 hours.
              </span>
              <span className="hidden md:block">
                <span className="block pb-1">Fresh clothes in 6 hours,</span>
                <span className="block pb-1">
                  <em className="font-editorial font-normal italic text-[#C4B5FD] tracking-[-0.01em] pr-1">
                    never
                  </em>{" "}
                  mixed with anyone else&apos;s.
                </span>
              </span>
            </h1>

            {/* Responsive Subhead */}
            <p className="md:hidden text-[13.5px] leading-[1.5] text-[#FAF8F3]/78 max-w-[34ch] mb-4.5">
              Washed alone in soft water &amp; steam-ironed. Doorstep pickup across South Bangalore.
            </p>
            <p className="hidden md:block text-[15.5px] lg:text-[17.5px] text-[#FAF8F3]/80 leading-[1.58] max-w-[46ch] mb-7">
              {heroIntent.subhead}
            </p>

            {/* Store Badges — Frosted Glass on Obsidian */}
            <div className="mb-4 md:max-w-md md:mb-5">
              <AppPlatformLinks
                appDownloadUrl={appDownloadUrl}
                variant="dark"
                contextLabel="Hero"
              />
            </div>

            {/* Offer Code Pill (Mobile Centered / Desktop Left-Aligned) */}
            <div className="flex justify-center pt-1 md:justify-start md:pt-0 md:flex-wrap md:items-center md:gap-3">
              <button
                type="button"
                onClick={handleCopyCode}
                aria-label="Copy promo code SPINZO100 for ₹300 off first 3 orders"
                className="group inline-flex items-center gap-2 px-3.5 py-1.5 md:px-4 md:py-2 rounded-full bg-white/[0.08] md:bg-white/[0.09] hover:bg-white/[0.14] md:hover:bg-white/[0.16] border border-white/16 md:border-white/18 backdrop-blur-md transition-all"
              >
                <SparkleIcon size={14} weight="duotone" className="text-[#FFB324]" />
                <span className="md:hidden font-spec text-[11px] font-bold text-[#C4B5FD] group-hover:text-white">
                  {copied ? "COPIED!" : "SPINZO100 · ₹300 OFF FIRST 3 ORDERS"}
                </span>
                <span className="hidden md:inline font-spec text-[11px] font-bold text-[#FAF8F3]/80">
                  ₹300 OFF FIRST 3 ORDERS:
                </span>
                <span className="hidden md:inline font-spec text-xs font-extrabold text-[#C4B5FD] group-hover:text-white">
                  {copied ? "COPIED!" : "SPINZO100"}
                </span>
                {copied ? (
                  <CheckIcon size={13} weight="bold" className="text-[#10E5B2]" />
                ) : (
                  <CopyIcon size={13} className="text-[#C4B5FD] md:text-white/60 group-hover:text-white" />
                )}
              </button>
            </div>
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
