"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { XIcon, DeviceMobileIcon } from "@phosphor-icons/react";
import { useTrackedUrl } from "../lib/useTrackedUrl";
import { trackBookingConversion } from "../lib/deviceRouting";
import { SPRING_SNAPPY } from "./MotionPrimitives";

export const MobileAppBanner = () => {
  const [dismissed, setDismissed] = useState(true);
  const [pastHero, setPastHero] = useState(false);
  const [platform, setPlatform] = useState("other"); // "ios" | "android" | "other"
  const appDownloadUrl = useTrackedUrl(
    "https://spinzonow.onelink.me/SVxb/89uz4xf3",
    {
      deep_link_value: "SPINZO100",
    }
  );

  useEffect(() => {
    try {
      const isDismissed = sessionStorage.getItem("spinzo_banner_dismissed");
      if (!isDismissed) {
        setDismissed(false);
      }
    } catch {
      setDismissed(false);
    }

    if (typeof navigator !== "undefined") {
      const ua = navigator.userAgent || "";
      if (/iPad|iPhone|iPod/i.test(ua)) {
        setPlatform("ios");
      } else if (/Android/i.test(ua)) {
        setPlatform("android");
      }
    }

    const onScroll = () => {
      setPastHero(window.scrollY > 460);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem("spinzo_banner_dismissed", "true");
    } catch {
      // Ignore storage errors
    }
  };

  const ctaLabel =
    platform === "ios"
      ? "Get on App Store"
      : platform === "android"
      ? "Get on Play Store"
      : "Get the App";

  return (
    <AnimatePresence>
      {!dismissed && pastHero && (
        <motion.aside
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={SPRING_SNAPPY}
          className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-4 z-50 md:hidden"
          aria-label="Download SpinZo Mobile App"
        >
          <div className="flex items-center justify-between gap-2.5 max-w-lg mx-auto bg-[#140A26]/96 backdrop-blur-md border border-white/15 rounded-full p-2 pl-2.5 shadow-[0_18px_40px_-8px_rgba(20,10,38,0.58)]">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="relative w-9 h-9 rounded-xl overflow-hidden shadow-md shrink-0 ring-1 ring-white/20">
                <Image
                  src="/SpinZo.png"
                  alt="SpinZo App icon"
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-white leading-tight truncate font-display">
                  SpinZo App
                </p>
                <p className="font-spec text-[10px] text-[#10E5B2] truncate mt-0.5">
                  <strong className="text-white">SPINZO100</strong> · ₹300 OFF
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <a
                href={appDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-appsflyer-link="true"
                onClick={() =>
                  trackBookingConversion(`Mobile Sticky Dock - ${ctaLabel}`, {
                    platform,
                  })
                }
                className="store-download-btn spinzo-btn-primary inline-flex items-center justify-center gap-1.5 px-4 py-2.5 font-bold text-xs rounded-full whitespace-nowrap"
              >
                {platform === "ios" ? (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                ) : platform === "android" ? (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3.25 1.585a1.5 1.5 0 0 0-.25 1v18.83a1.5 1.5 0 0 0 .25 1l10.42-10.42z" fill="#EA4335" />
                    <path d="M17.15 12.443L13.67 8.96 3.25 19.38a1.5 1.5 0 0 0 .97.35 1.5 1.5 0 0 0 1-.38l11.93-6.91" fill="#FBBC05" />
                    <path d="M17.15 11.557L5.22 4.65a1.5 1.5 0 0 0-1-.38 1.5 1.5 0 0 0-.97.35l10.42 10.42z" fill="#4285F4" />
                    <path d="M17.15 12L13.67 8.52l-3.25 3.25L13.67 15.48z" fill="#34A853" />
                  </svg>
                ) : (
                  <DeviceMobileIcon size={14} weight="bold" className="shrink-0" />
                )}
                <span>{ctaLabel}</span>
              </a>
              <button
                type="button"
                onClick={handleDismiss}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#94A3B8] hover:text-white transition-colors shrink-0"
                aria-label="Dismiss app banner"
              >
                <XIcon size={15} weight="bold" />
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
