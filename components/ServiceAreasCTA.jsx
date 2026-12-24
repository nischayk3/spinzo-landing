"use client";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";

export function ServiceAreasCTA() {
  const appDownloadUrl = useTrackedUrl("https://spinzonow.onelink.me/SVxb/89uz4xf3", {
    deep_link_value: "SPINZO300",
  });
  const webAppUrl = useTrackedUrl("https://spinzo.in/", { coupon: "SPINZO300" });

  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={webAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackBookingConversion("Service Areas Schedule Web")}
        className="spinzo-btn-primary px-6 py-3.5 rounded-full font-bold text-sm inline-flex items-center gap-2"
      >
        Schedule 30-Min Pickup →
      </a>
      <a
        href={appDownloadUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-appsflyer-link="true"
        onClick={() => trackBookingConversion("Service Areas Download App")}
        className="store-download-btn px-6 py-3.5 bg-[#07142E] text-white rounded-full font-bold hover:bg-[#0F52FF] transition-colors text-sm"
      >
        Get iOS &amp; Android App
      </a>
    </div>
  );
}
