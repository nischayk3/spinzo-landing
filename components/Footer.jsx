"use client";
import { Phone } from "lucide-react";
import { useTrackedUrl } from "../lib/useTrackedUrl";

const CONTACT_PHONE = "+91 76768 78832";
const CONTACT_PHONE_TEL = "+917676878832";

export const Footer = () => {
  const webAppUrl = useTrackedUrl("https://spinzo.in/");
  const appDownloadUrl = useTrackedUrl("https://spinzonow.onelink.me/SVxb/89uz4xf3");

  return (
    <footer className="bg-zinc-50/80 border-t border-zinc-200/60 pt-16 lg:pt-20 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 mb-12">
          <div className="md:col-span-4 lg:col-span-5">
            <a href="/" className="text-2xl font-bold tracking-tight text-zinc-900 inline-block mb-4 font-display">
              Spinzo<span className="text-[#994BFF]">.</span>
            </a>
            <p className="text-zinc-600 max-w-sm leading-relaxed text-sm">
              Bangalore&apos;s fastest premium laundry service, designed for your modern lifestyle. Pickup in minutes, delivery in hours.
            </p>
            <div className="mt-6 space-y-2">
              <a
                href={`tel:${CONTACT_PHONE_TEL}`}
                className="inline-flex items-center gap-3 text-sm text-zinc-700 hover:text-[#994BFF] transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-white border border-zinc-200 flex items-center justify-center">
                  <Phone size={15} className="text-[#994BFF]" />
                </span>
                Help & Support: {CONTACT_PHONE}
              </a>
              <p className="inline-flex items-center gap-3 text-sm text-zinc-600 pl-11">
                <span className="text-zinc-400">9 AM – 10 PM, 7 days</span>
              </p>
            </div>
          </div>

          <div className="md:col-span-8 lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-sm font-semibold text-zinc-900 mb-4 uppercase tracking-wider">Services</h4>
              <ul className="space-y-2.5">
                <li><a href="/services/wash-and-fold" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Wash &amp; Fold</a></li>
                <li><a href="/services/wash-and-iron" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Wash &amp; Iron</a></li>
                <li><a href="/services/steam-ironing" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Steam Ironing</a></li>
                <li><a href="/services/dry-cleaning" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Dry Cleaning</a></li>
                <li><a href="/services/jacket-dry-cleaning" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Winter Jacket Dry Cleaning</a></li>
                <li><a href="/services/blanket-wash" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Blanket Wash</a></li>
                <li><a href="/services/shoe-cleaning" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Shoe Cleaning</a></li>
                <li><a href="/services/premium-laundry" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Premium Laundry</a></li>
                <li><a href="/services/express-laundry" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Express Same-Day</a></li>
                <li><a href="/services/ironing-prices" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Ironing Price List (₹10/pc)</a></li>
                <li><a href="/pricing" className="text-sm text-[#994BFF] font-semibold hover:underline">Pricing Rate Card →</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-900 mb-4 uppercase tracking-wider">Service Areas</h4>
              <ul className="space-y-2.5">
                <li><a href="/locations/koramangala" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Koramangala</a></li>
                <li><a href="/locations/hsr-layout" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">HSR Layout</a></li>
                <li><a href="/locations/btm-layout" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">BTM Layout</a></li>
                <li><a href="/locations/silk-board" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Silk Board (Hub)</a></li>
                <li><a href="/locations/jayanagar" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Jayanagar</a></li>
                <li><a href="/locations/jp-nagar" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">JP Nagar</a></li>
                <li><a href="/locations/bellandur" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Bellandur</a></li>
                <li><a href="/locations/sarjapur-road" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Sarjapur Road</a></li>
                <li><a href="/locations/electronic-city" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Electronic City</a></li>
                <li><a href="/locations/sg-palya" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">SG Palya</a></li>
                <li><a href="/service-areas" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors font-semibold">View All 20 Areas →</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-900 mb-4 uppercase tracking-wider">Company &amp; Guides</h4>
              <ul className="space-y-2.5">
                <li><a href="/about" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">About Spinzo</a></li>
                <li><a href="/pricing" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Pricing &amp; Plans</a></li>
                <li><a href="/laundry-charges-bangalore" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Bangalore Laundry Charges</a></li>
                <li><a href="/subscriptions" className="text-sm font-semibold text-[#994BFF] hover:underline transition-colors">Spinzo Pass (Monthly)</a></li>
                <li><a href="/pg-hostel-laundry-bangalore" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors font-medium">PG &amp; Hostel Laundry</a></li>
                <li><a href="/b2b" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors font-medium">B2B &amp; Bulk Laundry</a></li>
                <li><a href="/blog" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Laundry Guides &amp; Blog</a></li>
                <li><a href="/blog/best-laundry-app-bangalore-south-comparison" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Best Laundry App Bangalore</a></li>
                <li><a href="/blog/laundrymate-vs-spinzo-bangalore-comparison" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">LaundryMate vs Spinzo (2026)</a></li>
                <li><a href="/blog/best-laundry-service-bangalore-reddit-reviews" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Bangalore Laundry Reddit Reviews</a></li>
                <li><a href={webAppUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Web App (spinzo.in)</a></li>
                <li><a href={appDownloadUrl} target="_blank" rel="noopener noreferrer" data-appsflyer-link="true" className="store-download-btn text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Download App</a></li>
                <li><a href={`tel:${CONTACT_PHONE_TEL}`} className="text-sm text-zinc-600 hover:text-[#994BFF] transition-colors">Contact: {CONTACT_PHONE}</a></li>
              </ul>

              <h4 className="text-xs font-semibold text-zinc-900 mt-6 mb-3 uppercase tracking-wider">Comparisons &amp; Alternatives</h4>
              <ul className="space-y-1.5 text-xs">
                <li><a href="/compare/spinzo-vs-tumbledry" className="text-zinc-500 hover:text-[#994BFF] transition-colors">Spinzo vs Tumbledry</a></li>
                <li><a href="/compare/spinzo-vs-bumbledry" className="text-zinc-500 hover:text-[#994BFF] transition-colors">Spinzo vs BumbleDry</a></li>
                <li><a href="/compare/spinzo-vs-dhobermans" className="text-zinc-500 hover:text-[#994BFF] transition-colors">Spinzo vs dhobermans</a></li>
                <li><a href="/compare/spinzo-vs-the-laundry-basket" className="text-zinc-500 hover:text-[#994BFF] transition-colors">Spinzo vs The Laundry Basket</a></li>
                <li><a href="/compare/spinzo-vs-laundrymate" className="text-zinc-500 hover:text-[#994BFF] transition-colors">Spinzo vs Laundrymate</a></li>
                <li><a href="/compare/spinzo-vs-laundrokart" className="text-zinc-500 hover:text-[#994BFF] transition-colors">Spinzo vs LaundroKart</a></li>
                <li><a href="/compare/spinzo-vs-uclean" className="text-zinc-500 hover:text-[#994BFF] transition-colors">Spinzo vs UClean</a></li>
                <li><a href="/compare/spinzo-vs-washho" className="text-zinc-500 hover:text-[#994BFF] transition-colors">Spinzo vs Washho</a></li>
                <li><a href="/compare/spinzo-vs-local-dhobi" className="text-zinc-500 hover:text-[#994BFF] transition-colors">Spinzo vs Local Dhobi</a></li>
                <li className="pt-1.5"><a href="/alternatives/bumbledry" className="text-purple-600 hover:underline">BumbleDry Alternative →</a></li>
                <li><a href="/alternatives/tumbledry" className="text-purple-600 hover:underline">Tumbledry Alternative →</a></li>
                <li><a href="/alternatives/laundrokart" className="text-purple-600 hover:underline">LaundroKart Alternative →</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-200/60 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-zinc-500 text-center sm:text-left mb-4 sm:mb-0">
            &copy; {new Date().getFullYear()} Spinzo. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/spinzolaundry/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Spinzo on Instagram"
              className="w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-[#994BFF]/10 hover:text-[#994BFF] hover:border-[#994BFF]/30 shadow-sm transition-all duration-200"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a
              href="https://www.facebook.com/spinzolaundry/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Spinzo on Facebook"
              className="w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-[#994BFF]/10 hover:text-[#994BFF] hover:border-[#994BFF]/30 shadow-sm transition-all duration-200"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a
              href="https://www.linkedin.com/company/spinzoofficial/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Spinzo on LinkedIn"
              className="w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-[#994BFF]/10 hover:text-[#994BFF] hover:border-[#994BFF]/30 shadow-sm transition-all duration-200"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
