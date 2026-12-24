"use client";

import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";

/**
 * Reusable client-side Booking / App CTA for Server Component pages.
 * Ensures gclid, fbclid, UTMs, and optional promo params are always forwarded
 * and GA4 + Meta conversion micro-events fire reliably on every click.
 */
export function BookingCTA({
  href = "https://spinzo.in/",
  planName,
  overrideParams = {},
  extra = {},
  className = "",
  isAppLink = false,
  children,
}) {
  const trackedHref = useTrackedUrl(href, overrideParams);

  return (
    <a
      href={trackedHref}
      target="_blank"
      rel="noopener noreferrer"
      {...(isAppLink ? { "data-appsflyer-link": "true" } : {})}
      onClick={() => trackBookingConversion(planName, extra)}
      className={`${isAppLink ? "store-download-btn " : ""}${className}`}
    >
      {children}
    </a>
  );
}
