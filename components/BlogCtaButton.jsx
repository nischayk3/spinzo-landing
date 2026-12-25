"use client";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";

export function BlogCtaButton({ url, external, children }) {
  const isSpinzoBooking =
    typeof url === "string" && (url.includes("spinzo.in") || url.includes("onelink.me"));
  const isAppLink = typeof url === "string" && url.includes("onelink.me");
  const trackedUrl = useTrackedUrl(
    url,
    isAppLink
      ? { deep_link_value: "SPINZO100" }
      : isSpinzoBooking
      ? { coupon: "SPINZO100" }
      : {}
  );

  return (
    <a
      href={trackedUrl}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      {...(isAppLink ? { "data-appsflyer-link": "true" } : {})}
      onClick={() => {
        if (isSpinzoBooking) {
          trackBookingConversion("Blog Inline CTA");
        }
      }}
      className={`${isAppLink ? "store-download-btn " : ""}inline-flex px-6 py-3 bg-[#7C3AED] text-white rounded-lg font-semibold text-sm hover:bg-[#6D28D9] transition-colors`}
    >
      {children}
    </a>
  );
}
