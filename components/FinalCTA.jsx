"use client";
import { useState } from "react";
import { toast } from "sonner";
import {
  CheckIcon,
  CopyIcon,
  SparkleIcon,
} from "@phosphor-icons/react";
import { useTrackedUrl } from "../lib/useTrackedUrl";
import { trackCouponCopy } from "../lib/deviceRouting";
import { HydroWaveCanvas } from "./HydroWaveCanvas";
import { AppPlatformLinks } from "./AppPlatformLinks";

export const FinalCTA = () => {
  const [copied, setCopied] = useState(false);
  const webAppUrl = useTrackedUrl("https://spinzo.in/", { coupon: "SPINZO100" });
  const appDownloadUrl = useTrackedUrl(
    "https://spinzonow.onelink.me/SVxb/89uz4xf3",
    {
      deep_link_value: "SPINZO100",
    }
  );

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("SPINZO100").catch(() => {});
    }
    trackCouponCopy("SPINZO100", "final_cta");
    setCopied(true);
    toast.success("Code SPINZO100 copied — get ₹300 off on your first 3 orders (₹100 off each)!");
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="cta" className="py-8 sm:py-16 lg:py-20 px-4 sm:px-6 bg-[#FAF8F3]">
      <div className="relative max-w-7xl mx-auto rounded-[26px] sm:rounded-[40px] bg-[#140A26] text-white overflow-hidden shadow-[0_32px_72px_-16px_rgba(20,10,38,0.45)] surface-grain">
        <HydroWaveCanvas
          variant="dark"
          className="absolute inset-0 w-full h-full opacity-90"
        />

        <div className="relative z-10 p-5 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-7 text-left">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#10E5B2]/15 border border-[#10E5B2]/30 font-spec text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.09em] text-[#10E5B2] mb-3.5">
              <span className="w-2 h-2 rounded-full bg-[#10E5B2]" />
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

            {/* Tactile Offer Code Ticket */}
            <button
              type="button"
              onClick={handleCopy}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/16 border border-white/20 backdrop-blur-md transition-colors"
            >
              <SparkleIcon size={16} weight="duotone" className="text-[#FFB324]" />
              <span className="font-spec text-[11px] uppercase tracking-[0.06em] text-[#CBD5E1]">
                ₹300 OFF FIRST 3 ORDERS:
              </span>
              <span className="font-spec text-xs font-extrabold text-white">
                {copied ? "COPIED!" : "SPINZO100"}
              </span>
              {copied ? (
                <CheckIcon size={15} weight="bold" className="text-[#10E5B2]" />
              ) : (
                <CopyIcon size={15} className="text-[#94A3B8]" />
              )}
            </button>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3.5">
            <AppPlatformLinks
              appDownloadUrl={appDownloadUrl}
              webAppUrl={webAppUrl}
              variant="dark"
              highlightWeb={true}
              contextLabel="Final CTA"
            />

            <p className="font-spec text-[10.5px] text-center text-[#94A3B8]">
              NO MANDATORY PREPAID WALLET · CANCEL OR RESCHEDULE FREE
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
