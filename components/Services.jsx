"use client";
import { LightningIcon, ClockIcon } from "@phosphor-icons/react";
import { ScrollRevealGroup } from "./MotionPrimitives";

const ALL_SIX_DISCIPLINES = [
  {
    slug: "wash-and-fold",
    title: "Wash & Fold",
    window: "6–8 hr Express",
    badge: "Same-Day Express",
    badgeStyle: "bg-white/94 backdrop-blur-md text-[#160C28]",
    objectPos: "object-top",
    description:
      "Daily tees, jeans, bedsheets & towels washed alone, dried soft, and neatly folded.",
    image: "/images/services/spinzo-wash-and-fold-laundry-bangalore.webp",
    alt: "Uniformed SpinZo laundry specialist neatly folding everyday cotton t-shirts and jeans into crisp stacks",
  },
  {
    slug: "wash-and-iron",
    title: "Wash & Iron",
    window: "12–24 hrs",
    badge: "Most Popular",
    badgeStyle: "bg-[#7C3AED] text-white",
    objectPos: "object-top",
    description:
      "Office shirts, pants & kurtas washed alone in soft water and steam-pressed crisp.",
    image: "/images/services/spinzo-wash-and-steam-iron-bangalore.webp",
    alt: "Uniformed SpinZo specialist hanging freshly washed and steam-ironed formal shirts on wooden hangers",
  },
  {
    slug: "steam-ironing",
    title: "Steam Ironing",
    window: "12–24 hrs",
    badge: null,
    badgeStyle: "",
    objectPos: "object-top",
    description:
      "Ironing only — gentle steam press with zero burn marks or shiny patches.",
    image: "/images/services/spinzo-steam-ironing-istri-bangalore.webp",
    alt: "Uniformed SpinZo garment specialist steam-ironing a crisp white shirt on a professional ironing table",
  },
  {
    slug: "blanket-wash",
    title: "Blanket Wash",
    window: "24–48 hrs",
    badge: null,
    badgeStyle: "",
    objectPos: "object-top",
    description:
      "Heavy quilts, blankets & duvets deep-washed in large machines and returned fluffy.",
    image: "/images/services/spinzo-blanket-quilt-wash-bangalore.webp",
    alt: "Uniformed SpinZo specialist lifting a freshly washed fluffy cream quilt from a commercial washing machine",
  },
  {
    slug: "dry-cleaning",
    title: "Premium Laundry",
    window: "24–48 hrs",
    badge: null,
    badgeStyle: "",
    objectPos: "object-top",
    description:
      "Gentle wet-wash & stain care for blazers, silks & festive wear — zero chemical smell.",
    image: "/images/services/spinzo-gentle-wet-wash-dry-clean-alternative-bangalore.webp",
    alt: "Uniformed SpinZo garment care specialist vertical-steaming a tailored blazer and silk kurta on hangers",
  },
  {
    slug: "shoe-cleaning",
    title: "Shoe Cleaning",
    window: "24–48 hrs",
    badge: null,
    badgeStyle: "",
    objectPos: "object-top",
    description:
      "Hand-cleaned inside and out for white sneakers, sports shoes, canvas & suede.",
    image: "/images/services/spinzo-sneaker-shoe-cleaning-bangalore.webp",
    alt: "Uniformed SpinZo shoe-care specialist hand-cleaning a crisp white leather sneaker with a soft brush",
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-12 lg:py-22 bg-[#FAF8F3] text-[#160C28]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Clean Section Header */}
        <div className="mb-7 lg:mb-11">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F3EEFF] text-[#7C3AED] font-spec text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.09em] mb-3.5">
              <LightningIcon size={15} weight="fill" />
              OUR SERVICES
            </span>
            <h2 className="text-[28px] sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#160C28] font-display">
              What we{" "}
              <em className="font-editorial font-normal italic text-[#7C3AED]">
                clean
              </em>{" "}
              for you.
            </h2>
          </div>
        </div>

        {/* All 6 Services: Smooth Snap-Scroll Rail on Mobile, Clean 3x2 Grid on Desktop (Zero Redirect Leakage) */}
        <ScrollRevealGroup className="flex lg:grid lg:grid-cols-3 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-px-4 gap-3.5 sm:gap-5 lg:gap-6 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 pb-2 lg:pb-0 no-scrollbar">
          {ALL_SIX_DISCIPLINES.map((item) => (
            <article
              key={item.slug}
              data-reveal
              className="group spinzo-card rounded-[24px] lg:rounded-[28px] p-2 lg:p-2.5 flex flex-col w-[78vw] sm:w-[54vw] lg:w-auto shrink-0 snap-start"
            >
              <div className="relative aspect-[16/10] lg:aspect-[4/3.1] rounded-[18px] lg:rounded-[20px] overflow-hidden bg-[#F3EEFF]">
                <img
                  src={item.image}
                  alt={item.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-cover ${item.objectPos || "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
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
              </div>

              <div className="px-2.5 pt-3.5 pb-2.5 lg:px-3.5 lg:pt-4.5 lg:pb-3.5">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="text-[17px] lg:text-xl font-extrabold tracking-[-0.025em] text-[#160C28] font-display leading-snug">
                    {item.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 font-spec text-[10.5px] font-bold text-[#7C3AED] bg-[#F3EEFF] px-2.5 py-0.5 rounded-full shrink-0">
                    <ClockIcon size={11} weight="bold" />
                    {item.window}
                  </span>
                </div>
                <p className="text-[13.5px] lg:text-[14px] text-[#4A4252] leading-[1.52]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </ScrollRevealGroup>
      </div>
    </section>
  );
};
