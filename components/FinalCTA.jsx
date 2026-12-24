"use client";
import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  SparkleIcon,
} from "@phosphor-icons/react";
import { useTrackedUrl } from "../lib/useTrackedUrl";
import { trackBookingConversion, trackCouponCopy } from "../lib/deviceRouting";
import { HydroWaveCanvas } from "./HydroWaveCanvas";
import { Magnetic } from "./MotionPrimitives";

export const FinalCTA = () => {
  const [copied, setCopied] = useState(false);
  const webAppUrl = useTrackedUrl("https://spinzo.in/", { coupon: "SPINZO300" });
  const appDownloadUrl = useTrackedUrl(
    "https://spinzonow.onelink.me/SVxb/89uz4xf3",
    {
      deep_link_value: "SPINZO300",
    }
  );

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("SPINZO300").catch(() => {});
    }
    trackCouponCopy("SPINZO300", "final_cta");
    setCopied(true);
    toast.success("Code SPINZO300 copied — welcome perk auto-applied at checkout.");
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="cta" className="py-8 sm:py-16 lg:py-20 px-2.5 sm:px-6 bg-[#FAF8F3]">
      <div className="relative max-w-7xl mx-auto rounded-[26px] sm:rounded-[40px] bg-[#07142E] text-white overflow-hidden shadow-[0_32px_72px_-16px_rgba(7,20,46,0.45)] surface-grain">
        <HydroWaveCanvas
          variant="dark"
          className="absolute inset-0 w-full h-full opacity-90"
        />

        <div className="relative z-10 p-5 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-7 text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10E5B2]/15 border border-[#10E5B2]/30 font-spec text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.08em] text-[#10E5B2] mb-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10E5B2]" />
              OPEN 7 DAYS · 08:00 TO 22:00
            </span>

            <h2 className="text-[28px] sm:text-4xl lg:text-[50px] font-extrabold tracking-[-0.035em] leading-[1.03] text-white font-display mb-3 lg:mb-4">
              Your neighbours already quit{" "}
              <em className="font-editorial font-normal italic text-[#10E5B2]">
                Sunday
              </em>{" "}
              laundry.
            </h2>
            <p className="text-[14.5px] sm:text-[17px] text-[#CBD5E1] leading-[1.58] max-w-xl mb-5 lg:mb-6">
              Drop one bag by the door today. Spend this weekend over coffee in Koramangala or HSR — not babysitting a balcony drying rack.
            </p>

            {/* Tactile First-Order Code Ticket */}
            <button
              type="button"
              onClick={handleCopy}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/16 border border-white/20 backdrop-blur-md transition-colors"
            >
              <SparkleIcon size={16} weight="duotone" className="text-[#FFB324]" />
              <span className="font-spec text-[11px] uppercase tracking-[0.06em] text-[#CBD5E1]">
                FIRST-ORDER CODE:
              </span>
              <span className="font-spec text-xs font-extrabold text-white">
                {copied ? "COPIED!" : "SPINZO300"}
              </span>
              {copied ? (
                <CheckIcon size={15} weight="bold" className="text-[#10E5B2]" />
              ) : (
                <CopyIcon size={15} className="text-[#94A3B8]" />
              )}
            </button>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3.5">
            <Magnetic>
              <a
                href={webAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackBookingConversion("Final CTA Web App")}
                className="spinzo-btn-light w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:px-6 sm:py-4 rounded-full font-extrabold text-[14.5px] sm:text-[15.5px] whitespace-nowrap"
              >
                <span>Schedule 30-Min Pickup on Web</span>
                <ArrowRightIcon size={17} weight="bold" />
              </a>
            </Magnetic>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <a
                href={appDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-appsflyer-link="true"
                onClick={() => trackBookingConversion("Final CTA Google Play")}
                className="store-download-btn inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/18 text-white rounded-full px-4 py-3 border border-white/18 backdrop-blur-sm transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 shrink-0"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3.25 1.585a1.5 1.5 0 0 0-.25 1v18.83a1.5 1.5 0 0 0 .25 1l10.42-10.42z"
                    fill="#EA4335"
                  />
                  <path
                    d="M17.15 12.443L13.67 8.96 3.25 19.38a1.5 1.5 0 0 0 .97.35 1.5 1.5 0 0 0 1-.38l11.93-6.91"
                    fill="#FBBC05"
                  />
                  <path
                    d="M17.15 11.557L5.22 4.65a1.5 1.5 0 0 0-1-.38 1.5 1.5 0 0 0-.97.35l10.42 10.42z"
                    fill="#4285F4"
                  />
                  <path
                    d="M17.15 12L13.67 8.52l-3.25 3.25L13.67 15.48z"
                    fill="#34A853"
                  />
                </svg>
                <span className="text-xs font-bold">Google Play</span>
              </a>

              <a
                href={appDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-appsflyer-link="true"
                onClick={() => trackBookingConversion("Final CTA App Store")}
                className="store-download-btn inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/18 text-white rounded-full px-4 py-3 border border-white/18 backdrop-blur-sm transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current shrink-0 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <span className="text-xs font-bold">App Store</span>
              </a>
            </div>

            <p className="font-spec text-[10.5px] text-center text-[#94A3B8]">
              NO MANDATORY PREPAID WALLET · CANCEL OR RESCHEDULE FREE
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
