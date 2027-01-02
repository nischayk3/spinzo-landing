"use client";
import Link from "next/link";
import Image from "next/image";
import {
  PhoneIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  FacebookLogoIcon,
} from "@phosphor-icons/react";
import { useTrackedUrl } from "../lib/useTrackedUrl";
import { trackBookingConversion, trackPhoneClick } from "../lib/deviceRouting";

const CONTACT_PHONE = "+91 76768 78832";
const CONTACT_PHONE_TEL = "+917676878832";

export const Footer = () => {
  const webAppUrl = useTrackedUrl("https://spinzo.in/", { coupon: "SPINZO100" });
  const appDownloadUrl = useTrackedUrl(
    "https://spinzonow.onelink.me/SVxb/89uz4xf3",
    {
      deep_link_value: "SPINZO100",
    }
  );

  return (
    <footer className="bg-[#140A26] border-t border-white/10 pt-16 lg:pt-20 pb-24 md:pb-12 text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 pb-12 border-b border-white/10">
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4 group">
              <span className="relative w-9 h-9 rounded-xl overflow-hidden shadow-md shrink-0">
                <Image
                  src="/SpinZo.png"
                  alt="SpinZo logo"
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </span>
              <span className="text-2xl font-extrabold tracking-[-0.04em] text-white font-display">
                SpinZo
              </span>
            </Link>
            <p className="text-[#94A3B8] max-w-sm leading-relaxed text-sm mb-6">
              Solo-drum laundry, commercial steam ironing, and gentle garment care across South Bangalore. Dispatched directly from our BTM 1st Stage / Silk Board hub.
            </p>
            <div className="space-y-1.5 font-spec text-xs text-[#CBD5E1]">
              <p>GOLD LOAD BLDG, NO. 12, OUTER RING RD</p>
              <p>BTM 1ST STAGE, BENGALURU 560068</p>
              <div className="pt-3">
                <a
                  href={`tel:${CONTACT_PHONE_TEL}`}
                  onClick={() => trackPhoneClick("footer_primary")}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/8 hover:bg-[#7C3AED] text-white font-bold transition-colors"
                >
                  <PhoneIcon size={15} weight="duotone" className="text-[#10E5B2]" />
                  <span>{CONTACT_PHONE} · 08:00–22:00</span>
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-spec text-[11px] font-bold text-[#10E5B2] mb-4 uppercase tracking-[0.1em]">
                Services
              </h3>
              <ul className="space-y-2.5 text-[13.5px]">
                <li><Link href="/services/wash-and-fold" className="text-[#94A3B8] hover:text-white transition-colors">Wash &amp; Fold</Link></li>
                <li><Link href="/services/wash-and-iron" className="text-[#94A3B8] hover:text-white transition-colors">Wash &amp; Steam Iron</Link></li>
                <li><Link href="/services/steam-ironing" className="text-[#94A3B8] hover:text-white transition-colors">Steam Ironing (Istri)</Link></li>
                <li><Link href="/services/dry-cleaning" className="text-[#94A3B8] hover:text-white transition-colors">Dry-Clean Alternative</Link></li>
                <li><Link href="/services/blanket-wash" className="text-[#94A3B8] hover:text-white transition-colors">Blanket &amp; Quilt Wash</Link></li>
                <li><Link href="/services/shoe-cleaning" className="text-[#94A3B8] hover:text-white transition-colors">Sneaker &amp; Shoe Care</Link></li>
                <li><Link href="/services/express-laundry" className="text-[#94A3B8] hover:text-white transition-colors">Express 6–8 Hr Same-Day</Link></li>
                <li><Link href="/services/curtain-cleaning" className="text-[#94A3B8] hover:text-white transition-colors">Curtain &amp; Drape Wash</Link></li>
                <li><Link href="/services/ironing-prices" className="text-[#94A3B8] hover:text-white transition-colors">Steam Ironing Rate Card</Link></li>
                <li><Link href="/services" className="text-white font-bold hover:text-[#10E5B2] transition-colors">All Laundry Services →</Link></li>
                <li><Link href="/pricing" className="text-[#10E5B2] font-bold hover:underline">Full Service Rate Card →</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-spec text-[11px] font-bold text-[#10E5B2] mb-4 uppercase tracking-[0.1em]">
                South Bangalore Areas
              </h3>
              <ul className="space-y-2.5 text-[13.5px]">
                <li><Link href="/locations/btm-layout" className="text-[#94A3B8] hover:text-white transition-colors">BTM Layout (1st &amp; 2nd Stage)</Link></li>
                <li><Link href="/locations/hsr-layout" className="text-[#94A3B8] hover:text-white transition-colors">HSR Layout (Sectors 1–7)</Link></li>
                <li><Link href="/locations/kudlu" className="text-[#94A3B8] hover:text-white transition-colors">Kudlu &amp; Kudlu Gate</Link></li>
                <li><Link href="/locations/koramangala" className="text-[#94A3B8] hover:text-white transition-colors">Koramangala (Blocks 1–8)</Link></li>
                <li><Link href="/locations/jayanagar" className="text-[#94A3B8] hover:text-white transition-colors">Jayanagar</Link></li>
                <li><Link href="/locations/jp-nagar" className="text-[#94A3B8] hover:text-white transition-colors">JP Nagar (Phases 1–7)</Link></li>
                <li><Link href="/locations/silk-board" className="text-[#94A3B8] hover:text-white transition-colors">Silk Board (Dispatch Hub)</Link></li>
                <li><Link href="/locations/bommanahalli" className="text-[#94A3B8] hover:text-white transition-colors">Bommanahalli</Link></li>
                <li><Link href="/locations/bellandur" className="text-[#94A3B8] hover:text-white transition-colors">Bellandur</Link></li>
                <li><Link href="/locations/harlur" className="text-[#94A3B8] hover:text-white transition-colors">Harlur</Link></li>
                <li><Link href="/service-areas" className="text-white font-bold hover:text-[#10E5B2] transition-colors">All 20 Neighborhoods →</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-spec text-[11px] font-bold text-[#10E5B2] mb-4 uppercase tracking-[0.1em]">
                Company &amp; Resources
              </h3>
              <ul className="space-y-2.5 text-[13.5px]">
                <li><Link href="/about" className="text-[#94A3B8] hover:text-white transition-colors">About SpinZo</Link></li>
                <li><Link href="/subscriptions" className="font-bold text-[#FFB324] hover:underline">Spinzo Pass (Monthly)</Link></li>
                <li><Link href="/laundry-charges-bangalore" className="text-[#94A3B8] hover:text-white transition-colors">Bangalore Laundry Comparison</Link></li>
                <li><Link href="/pg-hostel-laundry-bangalore" className="text-[#94A3B8] hover:text-white transition-colors">PG &amp; Coliving Laundry</Link></li>
                <li><Link href="/b2b" className="text-[#94A3B8] hover:text-white transition-colors">Commercial &amp; Bulk Linen</Link></li>
                <li><Link href="/blog" className="text-[#94A3B8] hover:text-white transition-colors">Fabric &amp; Stain Guides</Link></li>
                <li><Link href="/compare/spinzo-vs-laundrymate" className="text-[#94A3B8] hover:text-white transition-colors">SpinZo vs LaundryMate</Link></li>
                <li><Link href="/compare/spinzo-vs-tumbledry" className="text-[#94A3B8] hover:text-white transition-colors">SpinZo vs Tumbledry</Link></li>
                <li><Link href="/compare/spinzo-vs-uclean" className="text-[#94A3B8] hover:text-white transition-colors">SpinZo vs UClean</Link></li>
                <li>
                  <a
                    href={webAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackBookingConversion("Footer Web App")}
                    className="text-white font-bold hover:text-[#10E5B2] transition-colors"
                  >
                    Book Online (spinzo.in) →
                  </a>
                </li>
                <li>
                  <a
                    href={appDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-appsflyer-link="true"
                    onClick={() => trackBookingConversion("Footer App Download")}
                    className="store-download-btn text-[#94A3B8] hover:text-white transition-colors"
                  >
                    iOS &amp; Android App
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#94A3B8]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
            <span>&copy; 2027 SpinZo. All rights reserved.</span>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/refund" className="hover:text-white transition-colors">Garment &amp; Refund Policy</Link>
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href="https://www.instagram.com/spinzolaundry/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SpinZo on Instagram"
              className="w-9 h-9 rounded-full bg-white/8 hover:bg-[#7C3AED] text-white/80 hover:text-white flex items-center justify-center transition-colors"
            >
              <InstagramLogoIcon size={18} weight="duotone" />
            </a>
            <a
              href="https://www.facebook.com/spinzolaundry/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SpinZo on Facebook"
              className="w-9 h-9 rounded-full bg-white/8 hover:bg-[#7C3AED] text-white/80 hover:text-white flex items-center justify-center transition-colors"
            >
              <FacebookLogoIcon size={18} weight="duotone" />
            </a>
            <a
              href="https://www.linkedin.com/company/spinzoofficial/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SpinZo on LinkedIn"
              className="w-9 h-9 rounded-full bg-white/8 hover:bg-[#7C3AED] text-white/80 hover:text-white flex items-center justify-center transition-colors"
            >
              <LinkedinLogoIcon size={18} weight="duotone" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
