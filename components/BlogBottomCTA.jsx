"use client";
import Link from "next/link";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";

export function BlogBottomCTA() {
  const appDownloadUrl = useTrackedUrl("https://spinzonow.onelink.me/SVxb/89uz4xf3", {
    deep_link_value: "SPINZO100",
  });
  const webAppUrl = useTrackedUrl("https://spinzo.in/", { coupon: "SPINZO100" });

  return (
    <div className="flex flex-wrap justify-center gap-3">
      <a
        href={webAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackBookingConversion("Blog Bottom Schedule Web")}
        className="spinzo-btn-primary px-6 py-3.5 rounded-full font-bold text-sm"
      >
        Schedule 30-Min Pickup →
      </a>
      <a
        href={appDownloadUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-appsflyer-link="true"
        onClick={() => trackBookingConversion("Blog Bottom Download App")}
        className="store-download-btn px-6 py-3.5 bg-[#140A26] text-white rounded-full font-bold hover:bg-[#7C3AED] transition-colors text-sm"
      >
        Get iOS &amp; Android App
      </a>
      <Link
        href="/services"
        className="px-6 py-3.5 bg-white text-[#160C28] rounded-full font-bold border border-[#E4E8F0] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors text-sm"
      >
        Explore Services
      </Link>
    </div>
  );
}
