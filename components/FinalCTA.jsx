"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Check, Copy } from "lucide-react";
import { useTrackedUrl } from "../lib/useTrackedUrl";
import { trackBookingConversion } from "../lib/deviceRouting";

export const FinalCTA = () => {
  const [copied, setCopied] = useState(false);
  const webAppUrl = useTrackedUrl("https://spinzo.in/");
  const appDownloadUrl = useTrackedUrl("https://spinzonow.onelink.me/SVxb/89uz4xf3");

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("SPINZO300").catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="cta" className="py-16 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div
          className="relative overflow-hidden rounded-[32px] bg-[#0D051B] p-8 sm:p-12 md:p-16 text-center shadow-[0_30px_70px_-20px_rgba(18,6,36,0.5)] border border-white/10"
          style={{ background: "linear-gradient(135deg, #0D051B 0%, #1C0A3A 55%, #2B0F5C 100%)" }}
        >
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[420px] h-[220px] bg-[#994BFF]/35 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-purple-100 mb-5">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Flat ₹300 off your first order</span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#994BFF]/40 text-white font-bold cursor-pointer"
              >
                {copied ? "Copied!" : "SPINZO300"}
                {copied ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
              </button>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-white mb-4 font-display leading-[1.08]">
              Test us with one small bag.
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-purple-100/80 mb-8 leading-relaxed">
              Send 3 everyday tees or your weekly pile. We&apos;ll pick up in 30 minutes, weigh live at your door, and earn your trust on the very first wash.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 mb-7">
              <motion.a
                href={webAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackBookingConversion("Final CTA Web App")}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-[#994BFF] hover:bg-[#A862FF] text-white font-bold text-base shadow-[0_14px_34px_-8px_rgba(153,75,255,0.65)] transition-colors"
              >
                Schedule 30-Min Pickup
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-3">
              <a
                href={appDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-appsflyer-link="true"
                onClick={() => trackBookingConversion("Final CTA Google Play")}
                className="store-download-btn inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/15 text-white rounded-xl px-4 py-2.5 border border-white/15 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3.25 1.585a1.5 1.5 0 0 0-.25 1v18.83a1.5 1.5 0 0 0 .25 1l10.42-10.42z" fill="#EA4335" />
                  <path d="M17.15 12.443L13.67 8.96 3.25 19.38a1.5 1.5 0 0 0 .97.35 1.5 1.5 0 0 0 1-.38l11.93-6.91" fill="#FBBC05" />
                  <path d="M17.15 11.557L5.22 4.65a1.5 1.5 0 0 0-1-.38 1.5 1.5 0 0 0-.97.35l10.42 10.42z" fill="#4285F4" />
                  <path d="M17.15 12L13.67 8.52l-3.25 3.25L13.67 15.48z" fill="#34A853" />
                  <path d="M17.15 11.557a1 1 0 0 1 0 1.772l-3.48-2.022 3.48-1.75z" fill="#34A853" />
                </svg>
                <div className="flex flex-col items-start leading-none text-left">
                  <span className="text-[9px] font-medium tracking-wider text-purple-200 uppercase">Get it on</span>
                  <span className="text-xs font-semibold text-white mt-0.5">Google Play</span>
                </div>
              </a>

              <a
                href={appDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-appsflyer-link="true"
                onClick={() => trackBookingConversion("Final CTA App Store")}
                className="store-download-btn inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/15 text-white rounded-xl px-4 py-2.5 border border-white/15 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current flex-shrink-0 text-white" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <div className="flex flex-col items-start leading-none text-left">
                  <span className="text-[9px] font-medium tracking-wider text-purple-200 uppercase">Download on the</span>
                  <span className="text-xs font-semibold text-white mt-0.5">App Store</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
