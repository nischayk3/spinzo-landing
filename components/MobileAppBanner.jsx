"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { XIcon, ArrowRightIcon, TagIcon } from "@phosphor-icons/react";
import { useTrackedUrl } from "../lib/useTrackedUrl";
import { trackBookingConversion } from "../lib/deviceRouting";
import { SPRING_SNAPPY } from "./MotionPrimitives";

export const MobileAppBanner = () => {
  const [dismissed, setDismissed] = useState(true);
  const [pastHero, setPastHero] = useState(false);
  const webAppUrl = useTrackedUrl("https://spinzo.in/", {
    coupon: "SPINZO300",
  });

  useEffect(() => {
    try {
      const isDismissed = sessionStorage.getItem("spinzo_banner_dismissed");
      if (!isDismissed) {
        setDismissed(false);
      }
    } catch {
      setDismissed(false);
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

  return (
    <AnimatePresence>
      {!dismissed && pastHero && (
        <motion.aside
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={SPRING_SNAPPY}
          className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-2.5 z-50 md:hidden"
          aria-label="Quick booking and rate card dock"
        >
          <div className="flex items-center justify-between gap-2 max-w-lg mx-auto bg-[#07142E]/95 backdrop-blur-md border border-white/15 rounded-full p-2 shadow-[0_18px_40px_-8px_rgba(7,20,46,0.58)]">
            <div className="flex items-center gap-2 pl-0.5 shrink-0">
              <span className="relative w-9 h-9 rounded-full overflow-hidden shadow-md shrink-0 ring-1 ring-white/20">
                <Image
                  src="/SpinZo.png"
                  alt="SpinZo logo"
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </span>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-white/10 hover:bg-white/18 text-white font-bold text-xs whitespace-nowrap transition-colors"
              >
                <TagIcon size={13} weight="bold" className="text-[#10E5B2]" />
                <span>Rates</span>
              </Link>
            </div>

            <div className="flex items-center gap-1 flex-1 justify-end min-w-0">
              <a
                href={webAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackBookingConversion("Mobile Thumb Dock Book Pickup")}
                className="spinzo-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 font-bold text-xs rounded-full whitespace-nowrap"
              >
                <span>Book 30-Min Pickup</span>
                <ArrowRightIcon size={13} weight="bold" />
              </a>
              <button
                type="button"
                onClick={handleDismiss}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#94A3B8] hover:text-white transition-colors shrink-0"
                aria-label="Dismiss quick dock"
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
