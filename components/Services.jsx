"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  LightningIcon,
  ClockIcon,
} from "@phosphor-icons/react";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";
import { ScrollRevealGroup, STUDIO_EASE } from "./MotionPrimitives";

const ALL_SIX_DISCIPLINES = [
  {
    code: "01",
    slug: "wash-and-iron",
    title: "Wash & Steam Iron",
    window: "12–24 hrs",
    badge: "Most Popular",
    badgeStyle: "bg-[#7C3AED] text-white",
    spec: "Solo Wash · Commercial Steam Press",
    description:
      "Office shirts, chinos, kurtas, and structured cottons washed in your own dedicated drum and steam-pressed crisp, ready to hang straight in your closet.",
    image: "/images/services/spinzo-wash-and-steam-iron-bangalore.jpg",
    alt: "Freshly laundered and steam-pressed cotton shirts on wooden hangers in natural morning daylight",
  },
  {
    code: "02",
    slug: "steam-ironing",
    title: "Steam Ironing (Istri)",
    window: "12–24 hrs",
    badge: null,
    badgeStyle: "",
    objectPos: "object-[center_55%]",
    spec: "Pressing Only · Hanger or Fold",
    description:
      "Already washed at home? Send clean shirts, trousers, and cotton sarees for pressurized steam finishing that keeps dark fabrics matte and wrinkle-free.",
    image: "/images/services/spinzo-steam-ironing-istri-bangalore.jpg",
    alt: "Stainless-steel commercial steam iron releasing fine steam beside a pressed white Oxford shirt",
  },
  {
    code: "03",
    slug: "blanket-wash",
    title: "Blankets, Quilts & Duvets",
    window: "24–48 hrs",
    badge: null,
    badgeStyle: "",
    objectPos: "object-[center_65%]",
    spec: "High-Capacity Drum · Fluff Dry",
    description:
      "Heavy double comforters, winter rajais, and duvets deep-washed in high-extraction drums, allergen-rinsed, and returned fresh in breathable covers.",
    image: "/images/services/spinzo-blanket-quilt-wash-bangalore.jpg",
    alt: "Folded down comforter, quilted cotton blanket, and knit throw on a warm oak bench",
  },
  {
    code: "04",
    slug: "wash-and-fold",
    title: "Everyday Wash & Fold",
    window: "6–8 hr Express",
    badge: "Same-Day Express",
    badgeStyle: "bg-white/94 backdrop-blur-md text-[#160C28]",
    spec: "Daily Wear · Sorted & Squared",
    description:
      "T-shirts, denim, gym wear, bedsheets, and bath towels washed alone in soft water, humidity-dried, and neatly stacked so unpacking takes ten seconds.",
    image: "/images/services/spinzo-wash-and-fold-laundry-bangalore.jpg",
    alt: "Neatly folded cotton t-shirts, denim jeans, and plush white bath towels on a sunlit marble table",
  },
  {
    code: "05",
    slug: "dry-cleaning",
    title: "Gentle Wet-Wash",
    window: "24–48 hrs",
    badge: null,
    badgeStyle: "",
    spec: "Dry-Clean Alternative · Stain Care",
    description:
      "Breathable, odor-free care for everyday formals, linens, hoodies, and washable jackets — pre-treated for oil, filter coffee, and cuff stains.",
    image: "/images/services/spinzo-gentle-wet-wash-dry-clean-alternative-bangalore.jpg",
    alt: "Tailored blazer in breathable garment cover beside a neatly folded emerald silk saree in a sunlit wardrobe",
  },
  {
    code: "06",
    slug: "shoe-cleaning",
    title: "Sneaker & Shoe Care",
    window: "24–48 hrs",
    badge: null,
    badgeStyle: "",
    spec: "Leather · Suede · Mesh Runners",
    description:
      "Material-safe deep cleaning for white leather sneakers, running shoes, canvas kicks, and suede — with midsole brightening and shape-safe air drying.",
    image: "/images/services/spinzo-sneaker-shoe-cleaning-bangalore.jpg",
    alt: "Spotless white leather sneakers and beige suede runners resting on a sunlit travertine bench beside a wooden shoe brush",
  },
];

const SPECIALTY_INDEX = [
  { label: "Express 6–8 Hr Same-Day", href: "/services/express-laundry" },
  { label: "Curtain & Drape Wash", href: "/services/curtain-cleaning" },
  { label: "Winter Jacket & Hoodie Care", href: "/services/jacket-dry-cleaning" },
  { label: "Saree Steam & Roll Finish", href: "/services/saree-dry-cleaning" },
  { label: "Premium Delicate Care", href: "/services/premium-laundry" },
  { label: "PG & Hostel Laundry", href: "/pg-hostel-laundry-bangalore" },
];

export const Services = () => {
  const webAppBase = useTrackedUrl("https://spinzo.in/", { coupon: "SPINZO300" });

  const serviceBookingHref = (slug) =>
    `${webAppBase}${webAppBase.includes("?") ? "&" : "?"}service=${slug}`;

  return (
    <section id="services" className="py-12 lg:py-24 bg-[#FAF8F3] text-[#160C28]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Expressive Studio Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 lg:gap-5 mb-7 lg:mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3EEFF] text-[#7C3AED] font-spec text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.08em] mb-3">
              <LightningIcon size={13} weight="fill" />
              WHAT WE CARE FOR
            </span>
            <h2 className="text-[28px] sm:text-4xl lg:text-[48px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#160C28] font-display">
              Six ways we keep your{" "}
              <em className="font-editorial font-normal italic text-[#7C3AED]">
                wardrobe
              </em>{" "}
              crisp.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/pricing"
              className="px-4 py-2 rounded-full bg-white text-xs font-bold text-[#3F4E6B] hover:text-[#7C3AED] shadow-[0_2px_10px_-2px_rgba(20,10,38,0.08),0_0_0_1px_rgba(22,12,40,0.06)] transition-colors"
            >
              View Rate Card →
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#160C28] hover:bg-[#7C3AED] text-white text-xs font-bold transition-colors"
            >
              <span>All 12 Services</span>
              <ArrowRightIcon size={14} weight="bold" />
            </Link>
          </div>
        </div>

        {/* Mobile/Tablet Swipe Hint */}
        <div className="flex lg:hidden items-center justify-between mb-2.5 px-1">
          <span className="font-spec text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#475569]">
            SWIPE TO EXPLORE ALL 6 SERVICES
          </span>
          <span className="font-spec text-[10.5px] font-bold text-[#7C3AED]">
            6 SERVICES →
          </span>
        </div>

        {/* All 6 Services: Horizontal Snap-Scroll Rail on Mobile/Tablet, 3x2 Grid on Desktop */}
        <ScrollRevealGroup className="flex lg:grid lg:grid-cols-3 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-px-4 gap-3.5 sm:gap-5 lg:gap-7 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 pb-4 lg:pb-0 mb-7 lg:mb-10 no-scrollbar">
          {ALL_SIX_DISCIPLINES.map((item) => (
            <article
              key={item.slug}
              data-reveal
              className="group spinzo-card spinzo-card-hover rounded-[24px] lg:rounded-[28px] p-2 lg:p-2.5 flex flex-col justify-between w-[78vw] sm:w-[56vw] lg:w-auto shrink-0 snap-start"
            >
              <div>
                <Link
                  href={`/services/${item.slug}`}
                  className="block relative aspect-[16/10] lg:aspect-[4/3.2] rounded-[18px] lg:rounded-[20px] overflow-hidden bg-[#F3EEFF]"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={`object-cover ${item.objectPos || "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.05]`}
                  />
                  {item.badge && (
                    <div className="absolute top-3 left-3">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-bold shadow-sm ${item.badgeStyle}`}
                      >
                        {item.badge}
                      </span>
                    </div>
                  )}
                </Link>

                <div className="px-2.5 pt-3.5 pb-3 lg:px-3.5 lg:pt-5 lg:pb-4">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <p className="font-spec text-[10px] lg:text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7C3AED] truncate">
                      {item.spec}
                    </p>
                    <span className="inline-flex items-center gap-1 font-spec text-[10px] lg:text-[10.5px] font-bold text-[#475569] shrink-0">
                      <ClockIcon size={12} weight="bold" className="text-[#7C3AED]" />
                      {item.window}
                    </span>
                  </div>
                  <h3 className="text-lg lg:text-xl font-extrabold tracking-[-0.025em] text-[#160C28] font-display mb-1.5 lg:mb-2">
                    <Link
                      href={`/services/${item.slug}`}
                      className="hover:text-[#7C3AED] transition-colors"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="text-[13.5px] lg:text-[14px] text-[#3F4E6B] leading-[1.55] lg:leading-[1.6] line-clamp-3 lg:line-clamp-none">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-2.5 pb-2.5 pt-2.5 lg:px-3.5 lg:pb-3 lg:pt-3 border-t border-[#E4E8F0] flex items-center justify-between gap-3">
                <Link
                  href={`/services/${item.slug}`}
                  className="py-1.5 text-xs font-bold text-[#3F4E6B] hover:text-[#7C3AED] transition-colors"
                >
                  See process →
                </Link>
                <a
                  href={serviceBookingHref(item.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackBookingConversion(`Discipline Card - ${item.title}`)}
                  className="inline-flex items-center gap-1 px-4 py-2.5 lg:py-2 rounded-full bg-[#160C28] hover:bg-[#7C3AED] text-white text-xs font-bold transition-colors"
                >
                  <span>Schedule</span>
                  <ArrowUpRightIcon size={13} weight="bold" />
                </a>
              </div>
            </article>
          ))}
        </ScrollRevealGroup>

        {/* Specialty Care Directory Pills */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: STUDIO_EASE }}
          className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 rounded-[22px] bg-white shadow-[0_4px_16px_-4px_rgba(20,10,38,0.06),0_0_0_1px_rgba(22,12,40,0.05)]"
        >
          <span className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#475569]">
            ALSO AVAILABLE:
          </span>
          <div className="flex flex-nowrap lg:flex-wrap overflow-x-auto lg:overflow-visible no-scrollbar items-center gap-2 w-full lg:w-auto -mx-1 px-1 lg:mx-0 lg:px-0">
            {SPECIALTY_INDEX.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="shrink-0 px-3.5 py-1.5 rounded-full bg-[#FAF8F3] hover:bg-[#7C3AED] text-xs font-bold text-[#160C28] hover:text-white transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
