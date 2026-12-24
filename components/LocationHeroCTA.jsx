"use client";
import { Smartphone, ArrowRight, Tag } from "lucide-react";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";

export function LocationHeroCTA({ slug, name }) {
  const webAppUrl = useTrackedUrl(`https://spinzo.in/?ref=${slug}&coupon=SPINZO300`);
  const appDownloadUrl = useTrackedUrl("https://spinzonow.onelink.me/SVxb/89uz4xf3", {
    af_adset: slug,
    deep_link_value: "SPINZO300",
  });

  return (
    <div className="mt-7 space-y-3.5">
      <div className="inline-flex items-center gap-1.5 font-spec text-[11px] font-bold text-[#7C3AED] bg-[#F3EEFF] px-3.5 py-1.5 rounded-full">
        <Tag className="w-3.5 h-3.5" />
        <span>FLAT ₹300 OFF FIRST ORDER · CODE SPINZO300</span>
      </div>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <a
          href={webAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackBookingConversion(`Location Hero Web - ${name}`, { area: name, slug })}
          className="spinzo-btn-primary inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm sm:text-base"
        >
          Book Pickup in {name}
          <ArrowRight className="w-4 h-4" />
        </a>
        <a
          href={appDownloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-appsflyer-link="true"
          onClick={() => trackBookingConversion(`Location Hero App - ${name}`, { area: name, slug })}
          className="store-download-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-[#160C28] rounded-full font-bold text-sm shadow-xs border border-[#E4E8F0] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors"
        >
          <Smartphone className="w-4 h-4 text-[#7C3AED]" />
          Get SpinZo App
        </a>
      </div>
    </div>
  );
}
