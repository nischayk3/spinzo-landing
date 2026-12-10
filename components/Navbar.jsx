"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Smartphone, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import logo from "../assets/SpinZo.png";
import { useTrackedUrl } from "../lib/useTrackedUrl";
import { trackBookingConversion } from "../lib/deviceRouting";

const navLinks = [
  { label: "Services", href: "/services", isRoute: true },
  { label: "Pricing", href: "/pricing", isRoute: true },
  { label: "Spinzo Pass", href: "/subscriptions", isRoute: true },
  { label: "Areas", href: "/service-areas", isRoute: true },
  { label: "Blog", href: "/blog", isRoute: true },
];

export const Navbar = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const webAppUrl = useTrackedUrl("https://spinzo.in/");
  const appDownloadUrl = useTrackedUrl("https://spinzonow.onelink.me/SVxb/89uz4xf3");

  useEffect(() => {
    const getScrollY = () =>
      window.scrollY ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;

    const onScroll = () => setScrolled(getScrollY() > 40);
    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    document.body.addEventListener("scroll", onScroll, { passive: true });

    // Bulletproof fallback: observe #hero visibility directly
    let observer;
    const heroEl = document.getElementById("hero");
    if (heroEl && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) {
            setScrolled(true);
          } else {
            setScrolled(getScrollY() > 40);
          }
        },
        { threshold: 0.08 }
      );
      observer.observe(heroEl);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.body.removeEventListener("scroll", onScroll);
      if (observer) observer.disconnect();
    };
  }, [pathname]);

  const isDarkSurface = isHome && !scrolled && !mobileOpen;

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

  return (
    <>
      <nav
        style={{
          backgroundColor: isDarkSurface
            ? "rgba(13, 5, 27, 0.92)"
            : "rgba(255, 255, 255, 0.96)",
          borderBottom: isDarkSurface
            ? "1px solid rgba(255, 255, 255, 0.10)"
            : "1px solid rgba(18, 6, 36, 0.08)",
        }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl transition-all duration-300 shadow-[0_4px_24px_-8px_rgba(18,6,36,0.12)]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-18 sm:h-20 relative">
          {/* Left: Logo & Brand Name */}
          <Link
            href="/"
            onClick={handleBrandClick}
            className="flex items-center gap-2.5 cursor-pointer select-none group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#994BFF] rounded-full pr-2"
          >
            <div
              className={`flex items-center justify-center p-1 rounded-full overflow-hidden shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                isDarkSurface
                  ? "bg-white/10 border border-white/20"
                  : "bg-white border border-[#994BFF]/25 shadow-sm"
              }`}
            >
              <Image
                src={logo}
                alt="SpinZo Logo"
                width={32}
                height={32}
                priority
                className="object-cover scale-110 rounded-full"
              />
            </div>
            <span
              style={{ color: isDarkSurface ? "#FFFFFF" : "#120624" }}
              className="font-extrabold text-xl sm:text-2xl tracking-tight font-display transition-colors duration-300"
            >
              Spin<span style={{ color: isDarkSurface ? "#C89BFF" : "#994BFF" }}>Zo</span>
            </span>
          </Link>

          {/* Center: Clean 5-Link Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                  isDarkSurface
                    ? "text-purple-100/85 hover:text-white hover:bg-white/10"
                    : "text-zinc-700 hover:text-[#120624] hover:bg-purple-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right: Subtle Phone + Primary CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+917676878832"
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold rounded-full transition-colors ${
                isDarkSurface
                  ? "text-purple-200 hover:text-white hover:bg-white/10"
                  : "text-zinc-700 hover:text-[#994BFF]"
              }`}
              aria-label="Call Spinzo Support"
            >
              <Phone className="w-4 h-4 text-[#994BFF]" />
              <span className="hidden xl:inline">+91 76768 78832</span>
            </a>
            <motion.a
              href={webAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackBookingConversion("Schedule Pickup Navbar")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 text-sm font-bold text-white bg-[#994BFF] hover:bg-[#A862FF] rounded-full shadow-[0_6px_20px_-4px_rgba(153,75,255,0.5)] transition-colors whitespace-nowrap"
            >
              Schedule Pickup
            </motion.a>
          </div>

          {/* Mobile & Tablet: Call + Menu Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href="tel:+917676878832"
              style={{
                backgroundColor: isDarkSurface ? "rgba(255, 255, 255, 0.12)" : "#F5EEFF",
                color: isDarkSurface ? "#E9D5FF" : "#994BFF",
                borderColor: isDarkSurface ? "rgba(255, 255, 255, 0.2)" : "#E9D5FF",
              }}
              className="w-10 h-10 rounded-full flex items-center justify-center border transition-colors"
              aria-label="Call Spinzo"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              style={{
                color: isDarkSurface ? "#FFFFFF" : "#120624",
                backgroundColor: isDarkSurface ? "rgba(255, 255, 255, 0.08)" : "rgba(18, 6, 36, 0.05)",
              }}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: "easeInOut" }}
              className="lg:hidden bg-white border-t border-purple-900/10 overflow-hidden shadow-2xl"
            >
              <div className="px-5 py-5 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-base font-semibold text-[#120624] py-3 px-3 rounded-xl transition-colors hover:bg-purple-50 block"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="grid grid-cols-2 gap-2.5 mt-4">
                  <a
                    href={appDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-appsflyer-link="true"
                    className="store-download-btn px-4 py-3 text-sm font-semibold text-[#120624] bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-xl flex items-center justify-center gap-1.5"
                    onClick={() => {
                      trackBookingConversion("Mobile Menu Download App");
                      setMobileOpen(false);
                    }}
                  >
                    <Smartphone className="w-4 h-4 text-[#994BFF]" />
                    Get App
                  </a>
                  <a
                    href={webAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 text-sm font-bold text-white bg-[#994BFF] hover:bg-[#8233EC] rounded-xl text-center"
                    onClick={() => {
                      trackBookingConversion("Mobile Menu Schedule Pickup Web");
                      setMobileOpen(false);
                    }}
                  >
                    Book Pickup
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Only render white spacer on non-homepage routes so homepage hero bleeds seamlessly to the top */}
      {!isHome && <div className="h-20" />}
    </>
  );
};
