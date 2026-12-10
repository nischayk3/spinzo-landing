"use client";
import { Smartphone, ArrowRight, Tag } from "lucide-react";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";

export function LocationHeroCTA({ slug, name }) {
  const webAppUrl = useTrackedUrl(`https://spinzo.in/?ref=${slug}`);
  const appDownloadUrl = useTrackedUrl("https://spinzonow.onelink.me/SVxb/89uz4xf3", {
    af_sub2: slug,
  });

  return (
    <div className="mt-7 space-y-3">
      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#994BFF] bg-purple-50 border border-purple-200/80 px-3 py-1.5 rounded-full">
        <Tag className="w-3.5 h-3.5" />
        <span>Flat ₹300 OFF first order · Code SPINZO300</span>
      </div>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <a
          href={webAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackBookingConversion(`Location Hero Web - ${name}`, { area: name, slug })}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#994BFF] hover:bg-[#8233EC] text-white rounded-xl font-bold text-sm sm:text-base transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#994BFF]/25"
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
          className="store-download-btn inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white text-[#1F0B3F] rounded-xl font-semibold text-sm border border-purple-200 hover:border-[#994BFF] hover:bg-purple-50/50 transition-colors duration-200 shadow-sm"
        >
          <Smartphone className="w-4 h-4 text-[#994BFF]" />
          Get Spinzo App
        </a>
      </div>
    </div>
  );
}
