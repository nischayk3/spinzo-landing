"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRightIcon,
  DeviceMobileIcon,
  ListIcon,
  XIcon,
} from "@phosphor-icons/react";
import { useTrackedUrl } from "../lib/useTrackedUrl";
import { trackBookingConversion } from "../lib/deviceRouting";
import { SPRING_SNAPPY, STUDIO_EASE } from "./MotionPrimitives";

const navLinks = [
  { label: "Services", id: "services", href: "/#services" },
  { label: "How it Works", id: "how-it-works", href: "/#how-it-works" },
  { label: "Why SpinZo", id: "why-spinzo", href: "/#why-spinzo" },
  { label: "Areas", id: "service-areas", href: "/#service-areas" },
  { label: "FAQs", id: "faq", href: "/#faq" },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const webAppUrl = useTrackedUrl("https://spinzo.in/", { coupon: "SPINZO100" });
  const appDownloadUrl = useTrackedUrl("https://spinzonow.onelink.me/SVxb/89uz4xf3", {
    deep_link_value: "SPINZO100",
  });

  useEffect(() => {
    const onScroll = () => setScrolled((window.scrollY || 0) > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const isHome = pathname === "/";
  const isGhost = isHome && !scrolled && !mobileOpen;

  const handleBrandClick = (e) => {
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      e.preventDefault();
      if (window.lenisInstance) {
        window.lenisInstance.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
    setMobileOpen(false);
  };

  const handleSectionClick = (e, link) => {
    setMobileOpen(false);
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      const target = document.getElementById(link.id);
      if (target) {
        e.preventDefault();
        if (window.lenisInstance) {
          window.lenisInstance.scrollTo(target, { offset: -76 });
        } else {
          const top = target.getBoundingClientRect().top + window.scrollY - 76;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-2.5 lg:pt-3.5 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-7xl mx-auto transition-all duration-300 ease-out rounded-full ${
            scrolled || mobileOpen
              ? "bg-white/94 backdrop-blur-xl shadow-[0_8px_32px_-8px_rgba(20,10,38,0.14),0_0_0_1px_rgba(124,58,237,0.10)] px-3 sm:px-5 h-14 lg:h-15"
              : isGhost
              ? "bg-transparent px-1 sm:px-2 h-14 lg:h-16"
              : "bg-white/85 backdrop-blur-md shadow-[0_2px_12px_-4px_rgba(20,10,38,0.06),0_0_0_1px_rgba(22,12,40,0.06)] px-3.5 sm:px-6 h-14 lg:h-16"
          } flex items-center justify-between`}
        >
          {/* Left: Authentic SpinZo Brand Icon + Wordmark */}
          <Link
            href="/"
            onClick={handleBrandClick}
            className="inline-flex items-center gap-2.5 select-none group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-full pr-2"
          >
            <span className="relative w-8 h-8 lg:w-9 lg:h-9 rounded-xl overflow-hidden shadow-[0_4px_12px_-2px_rgba(18,8,34,0.32)] transition-transform duration-300 group-hover:scale-105 shrink-0">
              <Image
                src="/SpinZo.png"
                alt="SpinZo logo"
                fill
                sizes="36px"
                className="object-cover"
              />
            </span>
            <div className="flex items-baseline gap-2">
              <span
                className={`font-extrabold text-[20px] lg:text-[21px] tracking-[-0.04em] font-display transition-colors ${
                  isGhost ? "text-[#FAF8F3]" : "text-[#160C28]"
                }`}
              >
                SpinZo
              </span>
              <span
                className={`hidden sm:inline-flex items-center gap-1 font-spec text-[10px] font-semibold uppercase tracking-[0.1em] px-2 py-0.5 rounded-full transition-colors ${
                  isGhost
                    ? "text-[#FAF8F3] bg-white/12 border border-white/15 backdrop-blur-md"
                    : "text-[#7C3AED] bg-[#F3EEFF]"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#10E5B2]" />
                BLR
              </span>
            </div>
          </Link>

          {/* Center: Same-Page Smooth-Scroll Navigation (Frosted Dark Over Hero, Light on Scroll) */}
          <nav
            aria-label="Primary"
            className={`hidden lg:flex items-center gap-0.5 p-1 rounded-full transition-colors ${
              isGhost
                ? "bg-[#120822]/55 backdrop-blur-md border border-white/14"
                : "bg-[#FAF8F3]/90 border border-[#160C28]/6"
            }`}
            onMouseLeave={() => setHoveredLink(null)}
          >
            {navLinks.map((link) => {
              const showPill = hoveredLink === link.id;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleSectionClick(e, link)}
                  onMouseEnter={() => setHoveredLink(link.id)}
                  className={`relative px-4 py-1.5 text-[13.5px] font-semibold rounded-full transition-colors ${
                    isGhost
                      ? showPill
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                      : showPill
                      ? "text-[#160C28]"
                      : "text-[#3F4E6B] hover:text-[#160C28]"
                  }`}
                >
                  {showPill && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={SPRING_SNAPPY}
                      className={`absolute inset-0 rounded-full ${
                        isGhost
                          ? "bg-white/16 border border-white/15"
                          : "bg-white shadow-[0_2px_8px_rgba(20,10,38,0.08),0_0_0_1px_rgba(124,58,237,0.08)]"
                      }`}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Desktop: Single Clean Book Now CTA -> OneLink (App Store / Play Store) */}
          <div className="hidden lg:flex items-center">
            <a
              href={appDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-appsflyer-link="true"
              onClick={() => trackBookingConversion("Book Now Navbar Desktop OneLink")}
              className="store-download-btn spinzo-btn-primary inline-flex items-center gap-1.5 px-5 py-2.5 text-[13.5px] font-bold rounded-full whitespace-nowrap"
            >
              <span>Book Now</span>
              <ArrowUpRightIcon size={15} weight="bold" />
            </a>
          </div>

          {/* Mobile & iPad Controls: Clean Book Now (OneLink) + Hamburger */}
          <div className="lg:hidden flex items-center gap-2">
            {isGhost ? (
              <>
                <a
                  href={appDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-appsflyer-link="true"
                  onClick={() => trackBookingConversion("Book Now Navbar Mobile Top OneLink")}
                  className="store-download-btn inline-flex items-center gap-1 px-3.5 py-2 text-xs font-bold rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 backdrop-blur-md transition-colors whitespace-nowrap"
                >
                  <span>Book Now</span>
                  <ArrowUpRightIcon size={13} weight="bold" />
                </a>
                <button
                  type="button"
                  className="w-10 h-10 rounded-full text-[#FAF8F3] hover:bg-white/12 flex items-center justify-center transition-colors"
                  onClick={() => setMobileOpen(!mobileOpen)}
                  aria-label="Toggle navigation menu"
                  aria-expanded={mobileOpen}
                >
                  <ListIcon size={22} weight="bold" />
                </button>
              </>
            ) : (
              <>
                <a
                  href={appDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-appsflyer-link="true"
                  onClick={() => trackBookingConversion("Book Now Navbar Mobile Scrolled OneLink")}
                  className="store-download-btn spinzo-btn-primary inline-flex items-center gap-1 px-4 py-2 text-xs font-bold rounded-full whitespace-nowrap"
                >
                  <span>Book Now</span>
                  <ArrowUpRightIcon size={13} weight="bold" />
                </a>
                <button
                  type="button"
                  className="w-10 h-10 rounded-full bg-[#160C28] text-white flex items-center justify-center"
                  onClick={() => setMobileOpen(!mobileOpen)}
                  aria-label="Toggle navigation menu"
                  aria-expanded={mobileOpen}
                >
                  {mobileOpen ? <XIcon size={18} weight="bold" /> : <ListIcon size={18} weight="bold" />}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Animated Mobile / iPad Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: STUDIO_EASE }}
              className="pointer-events-auto lg:hidden max-w-7xl mx-auto mt-2.5 bg-white/96 backdrop-blur-xl rounded-[24px] shadow-[0_24px_48px_-12px_rgba(20,10,38,0.20),0_0_0_1px_rgba(124,58,237,0.10)] overflow-hidden"
            >
              <div className="p-5 divide-y divide-[#E4E8F0]">
                <div className="flex flex-col pb-3">
                  {navLinks.map((link) => (
                    <Link
                      key={link.id}
                      href={link.href}
                      className="py-3 text-[16px] font-bold text-[#160C28] hover:text-[#7C3AED] transition-colors flex items-center justify-between font-display"
                      onClick={(e) => handleSectionClick(e, link)}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRightIcon size={16} className="text-[#7C3AED]" />
                    </Link>
                  ))}
                </div>
                <div className="pt-4 flex flex-col sm:grid sm:grid-cols-2 gap-2.5">
                  <a
                    href={webAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="spinzo-btn-primary px-4 py-3.5 text-sm font-bold rounded-full flex items-center justify-center gap-1.5 whitespace-nowrap"
                    onClick={() => {
                      trackBookingConversion("Mobile Menu Schedule on Web");
                      setMobileOpen(false);
                    }}
                  >
                    <span>Schedule on Web</span>
                    <ArrowUpRightIcon size={15} weight="bold" />
                  </a>
                  <a
                    href={appDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-appsflyer-link="true"
                    className="store-download-btn px-4 py-3 text-xs font-bold text-[#160C28] bg-[#F3EEFF] rounded-full flex items-center justify-center gap-1.5 whitespace-nowrap"
                    onClick={() => {
                      trackBookingConversion("Mobile Menu Download App");
                      setMobileOpen(false);
                    }}
                  >
                    <DeviceMobileIcon size={16} weight="duotone" className="text-[#7C3AED]" />
                    <span>Get SpinZo App</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Fixed header spacer (hidden on homepage so full-bleed dark Hero starts at y=0 across Mobile, iPad & Desktop) */}
      {!isHome && <div className="h-[68px] sm:h-20 lg:h-22" />}
    </>
  );
};
