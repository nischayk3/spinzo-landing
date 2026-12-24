"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { XIcon } from "@phosphor-icons/react";
import { useTrackedUrl } from "../lib/useTrackedUrl";
import { trackBookingConversion } from "../lib/deviceRouting";

export const MobileAppBanner = () => {
  const [dismissed, setDismissed] = useState(true);
  const [pastHero, setPastHero] = useState(false);
  const appDownloadUrl = useTrackedUrl(
    "https://spinzonow.onelink.me/SVxb/89uz4xf3",
    {
      deep_link_value: "SPINZO300",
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

    const onScroll = () => {
      setPastHero(window.scrollY > 520);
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
    <aside
      className="fixed bottom-3 inset-x-3 z-50 md:hidden"
      aria-label="Download SpinZo Mobile App"
    >
      <div className="flex items-center justify-between gap-2.5 max-w-lg mx-auto bg-[#07142E]/96 backdrop-blur-xl border border-white/15 rounded-2xl px-3.5 py-2.5 shadow-[0_18px_40px_-8px_rgba(7,20,46,0.55)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="relative w-10 h-10 rounded-xl overflow-hidden shadow-md shrink-0">
            <Image
              src="/SpinZo.png"
              alt="SpinZo logo"
              fill
              sizes="40px"
              className="object-cover"
            />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold text-white leading-tight truncate">
              SpinZo for iOS &amp; Android
            </p>
            <p className="font-spec text-[10px] text-[#10E5B2] truncate mt-0.5">
              LIVE DRUM TRACKING · CODE <strong className="text-white">SPINZO300</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <a
            href={appDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-appsflyer-link="true"
            onClick={() => trackBookingConversion("Mobile Sticky Banner Install")}
            className="store-download-btn spinzo-btn-primary px-4 py-2.5 font-bold text-xs rounded-full whitespace-nowrap"
          >
            Get App
          </a>
          <button
            type="button"
            onClick={handleDismiss}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#94A3B8] hover:text-white transition-colors"
            aria-label="Dismiss app banner"
          >
            <XIcon size={16} weight="bold" />
          </button>
        </div>
      </div>
    </aside>
  );
};
