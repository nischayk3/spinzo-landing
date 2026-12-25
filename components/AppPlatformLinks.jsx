"use client";
import Image from "next/image";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { trackBookingConversion } from "../lib/deviceRouting";

/**
 * Consistent multi-platform CTA cluster:
 * Row 1: Industry-standard Google Play + App Store badges side-by-side
 * Row 2: Centered SpinZo Web App button with the official SpinZo logo
 */
export const AppPlatformLinks = ({
  appDownloadUrl,
  webAppUrl,
  variant = "dark",
  highlightWeb = false,
  contextLabel = "Hero",
  areaSlug = "",
}) => {
  const isDark = variant === "dark";

  const storeBtnClass = isDark
    ? "store-download-btn inline-flex items-center justify-center gap-2.5 bg-white/[0.11] hover:bg-white/[0.18] border border-white/22 text-white rounded-2xl px-3.5 py-3 backdrop-blur-md transition-all active:scale-[0.98]"
    : "store-download-btn inline-flex items-center justify-center gap-2.5 bg-[#120822] hover:bg-[#7C3AED] text-white rounded-xl px-3.5 py-2.5 shadow-sm transition-all active:scale-[0.98]";

  const webBtnClass = isDark
    ? "group inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-2xl bg-white/[0.11] hover:bg-white/[0.18] border border-white/22 hover:border-[#C4B5FD]/45 text-white backdrop-blur-md transition-all active:scale-[0.98]"
    : "group inline-flex items-center justify-center gap-2.5 px-6 py-2.5 rounded-xl bg-white hover:bg-[#F3EEFF] border border-[#7C3AED]/22 text-[#160C28] shadow-[0_4px_14px_-4px_rgba(124,58,237,0.14)] transition-all active:scale-[0.98]";

  return (
    <div className="space-y-3">
      {/* Row 1: Google Play + App Store */}
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={appDownloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-appsflyer-link="true"
          onClick={() =>
            trackBookingConversion(`${contextLabel} Google Play`, areaSlug ? { area: areaSlug } : {})
          }
          className={storeBtnClass}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 shrink-0"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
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
          <div className="text-left leading-none">
            <span className="block text-[8.5px] uppercase tracking-[0.06em] text-white/75">
              GET IT ON
            </span>
            <span className="block text-[13.5px] font-bold tracking-tight text-white mt-0.5">
              Google Play
            </span>
          </div>
        </a>

        <a
          href={appDownloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-appsflyer-link="true"
          onClick={() =>
            trackBookingConversion(`${contextLabel} App Store`, areaSlug ? { area: areaSlug } : {})
          }
          className={storeBtnClass}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 fill-current shrink-0 text-white"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
          </svg>
          <div className="text-left leading-none">
            <span className="block text-[8.5px] tracking-[0.02em] text-white/75">
              Download on the
            </span>
            <span className="block text-[13.5px] font-bold tracking-tight text-white mt-0.5">
              App Store
            </span>
          </div>
        </a>
      </div>

      {/* Row 2: Centered Web App Pill with SpinZo Logo */}
      <div className="flex justify-center">
        <a
          href={webAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackBookingConversion(`${contextLabel} Web App Logo CTA`, areaSlug ? { area: areaSlug } : {})
          }
          className={webBtnClass}
        >
          <span className="relative flex items-center justify-center w-6 h-6 rounded-lg overflow-hidden shrink-0 bg-[#7C3AED] ring-1 ring-white/25">
            <Image
              src="/SpinZo.png"
              alt="SpinZo Web App"
              width={24}
              height={24}
              className="w-full h-full object-cover"
            />
          </span>
          <span
            className={`text-[13.5px] font-bold tracking-tight ${
              isDark ? "text-white" : "text-[#160C28]"
            }`}
          >
            Web App
          </span>
          <ArrowUpRightIcon
            size={15}
            weight="bold"
            className={`shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
              isDark ? "text-[#C4B5FD]" : "text-[#7C3AED]"
            }`}
          />
        </a>
      </div>
    </div>
  );
};
