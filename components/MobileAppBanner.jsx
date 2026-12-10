"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { X, Sparkles } from "lucide-react";
import logo from "../assets/SpinZo.png";
import { useTrackedUrl } from "../lib/useTrackedUrl";
import { trackBookingConversion } from "../lib/deviceRouting";

export const MobileAppBanner = () => {
  const [dismissed, setDismissed] = useState(true);
  const [pastHero, setPastHero] = useState(false);
  const appDownloadUrl = useTrackedUrl("https://spinzonow.onelink.me/SVxb/89uz4xf3");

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
      setPastHero(window.scrollY > 480);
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

  if (dismissed || !pastHero) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#120624]/95 backdrop-blur-xl border-t border-white/15 px-4 py-3 shadow-[0_-10px_30px_rgba(0,0,0,0.45)]"
      role="banner"
      aria-label="Download Spinzo App"
    >
      <div className="flex items-center justify-between gap-2.5 max-w-lg mx-auto">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 p-0.5 flex-shrink-0 overflow-hidden">
            <Image
              src={logo}
              alt="Spinzo Logo"
              width={36}
              height={36}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-white leading-tight truncate">
              SpinZo App
            </p>
            <p className="text-[11px] text-purple-200 truncate flex items-center gap-1 mt-0.5">
              <Sparkles size={11} className="text-amber-300 flex-shrink-0" />
              <span>₹300 off · <strong className="text-white">SPINZO300</strong></span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <a
            href={appDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-appsflyer-link="true"
            onClick={() => trackBookingConversion("Mobile Sticky Banner Install")}
            className="store-download-btn px-3.5 py-2 bg-[#994BFF] hover:bg-[#A862FF] active:scale-95 text-white font-bold text-xs rounded-xl shadow-sm shadow-purple-500/30 transition-all whitespace-nowrap"
          >
            Get App
          </a>
          <button
            type="button"
            onClick={handleDismiss}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-purple-200/70 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Dismiss banner"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
