"use client";
import { motion } from "framer-motion";
import { CheckCircle2, Zap, Shirt, Wind, Sparkles, BedDouble, Footprints, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";
import { STUDIO_EASE } from "./MotionPrimitives";

const pricingPlans = [
  {
    name: "Wash & Fold",
    slug: "wash-and-fold",
    price: "₹85",
    unit: "/ kg",
    icon: Zap,
    turnaround: "6–12 Hours",
    subtitle: "Min 5 kg · Everyday wear & casuals",
    features: [
      "Solo-drum wash (zero mixing)",
      "Free 30-min doorstep pickup",
      "Digital weighing at your door",
      "Neatly folded & ready to store",
    ],
    popular: false,
  },
  {
    name: "Wash & Iron",
    slug: "wash-and-iron",
    price: "₹140",
    unit: "/ kg",
    icon: Shirt,
    turnaround: "12–24 Working Hrs",
    subtitle: "Min 5 kg · Office wear & formals",
    features: [
      "Individual wash + steam press",
      "Crisp, ready-to-wear finish",
      "Hanger or folded packing",
      "Free doorstep pickup & drop",
    ],
    popular: true,
  },
  {
    name: "Steam Ironing",
    slug: "steam-ironing",
    price: "₹10",
    unit: "/ pc",
    icon: Wind,
    turnaround: "12–24 Working Hrs",
    subtitle: "Min 10 pcs · Commercial steam press",
    features: [
      "Pressurized steam (zero scorch)",
      "Kurtis ₹30 · Sarees & Blazers ₹50",
      "Matte finish on dark fabrics",
      "Free pickup on 20+ pieces",
    ],
    popular: false,
  },
  {
    name: "Gentle Wet-Wash",
    slug: "dry-cleaning",
    price: "₹200",
    unit: "/ kg",
    icon: Sparkles,
    turnaround: "24–48 Working Hrs",
    subtitle: "Dry-clean alt. · Zero PERC solvents",
    features: [
      "Soft-water gentle wet wash",
      "Targeted stain pre-treatment",
      "Crisp commercial steam press",
      "60% cheaper than dry cleaners",
    ],
    popular: false,
  },
  {
    name: "Blanket Wash",
    slug: "blanket-wash",
    price: "₹299",
    unit: "+ / item",
    icon: BedDouble,
    turnaround: "24–48 Working Hrs",
    subtitle: "Single ₹299 · Double / Heavy ₹399",
    features: [
      "Deep allergen sanitization",
      "High-capacity solo drum cycle",
      "Ultra-soft fluff drying",
      "Breathable storage wrap",
    ],
    popular: false,
  },
  {
    name: "Sneaker & Shoe Care",
    slug: "shoe-cleaning",
    price: "₹150",
    unit: "+ / pair",
    icon: Footprints,
    turnaround: "24–48 Working Hrs",
    subtitle: "Sandals ₹150 · Sneakers ₹300",
    features: [
      "Hand-brushed by material type",
      "Midsole & outsole brightening",
      "Anti-odor sanitizing",
      "Free doorstep pickup & drop",
    ],
    popular: false,
  },
];

export const PricingSection = () => {
  const webAppBase = useTrackedUrl("https://spinzo.in/?coupon=SPINZO300");

  return (
    <section id="pricing" className="py-16 lg:py-24 bg-[#FAF8F3] text-[#160C28] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: STUDIO_EASE }}
          className="text-center mb-12 max-w-3xl mx-auto"
        >
          <span className="inline-block font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] bg-[#F3EEFF] px-3.5 py-1.5 rounded-full mb-3.5">
            100% TRANSPARENT PRICING
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.035em] text-[#160C28] mb-3 font-display">
            Honest rates.{" "}
            <em className="font-editorial font-normal italic text-[#7C3AED]">
              Zero
            </em>{" "}
            hidden charges.
          </h2>
          <p className="text-base text-[#3F4E6B] leading-relaxed">
            Every bag is digitally weighed at your doorstep with free 30-minute pickup and return delivery across South Bangalore.
          </p>
        </motion.div>

        {/* Mobile Swipe Hint */}
        <div className="flex sm:hidden items-center justify-between mb-3 px-1">
          <span className="font-spec text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#475569]">
            SWIPE ALL 6 RATE CARDS
          </span>
          <span className="font-spec text-[10.5px] font-bold text-[#7C3AED]">
            1 / 6 →
          </span>
        </div>

        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-px-4 gap-4 sm:gap-6 -mx-4 px-4 sm:mx-0 sm:px-0 pt-4 sm:pt-0 pb-4 sm:pb-0 no-scrollbar">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: STUDIO_EASE }}
              className={`relative rounded-[28px] p-6 sm:p-7 transition-all duration-200 flex flex-col justify-between w-[82vw] sm:w-auto shrink-0 snap-start ${
                plan.popular
                  ? "bg-[#140A26] text-white shadow-[0_24px_56px_-14px_rgba(20,10,38,0.45)] border border-[#10E5B2]/30"
                  : "spinzo-card spinzo-card-hover"
              }`}
            >
              <div>
                {plan.popular && (
                  <div className="absolute -top-3.5 left-6 bg-[#FFB324] text-[#160C28] font-spec text-[10.5px] font-extrabold px-3.5 py-1 rounded-full uppercase tracking-[0.06em] shadow-sm">
                    MOST POPULAR
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className={`text-xl font-extrabold font-display ${plan.popular ? "text-white" : "text-[#160C28]"}`}>
                    {plan.name}
                  </h3>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    plan.popular ? "bg-[#7C3AED]/30 text-[#10E5B2]" : "bg-[#F3EEFF] text-[#7C3AED]"
                  }`}>
                    <plan.icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="flex items-baseline gap-1.5 mb-3">
                  <span className={`text-3xl sm:text-4xl font-extrabold font-display tabular-nums ${plan.popular ? "text-white" : "text-[#160C28]"}`}>
                    {plan.price}
                  </span>
                  <span className={`text-xs font-bold ${plan.popular ? "text-[#94A3B8]" : "text-[#64748B]"}`}>
                    {plan.unit}
                  </span>
                </div>

                <div className={`mb-5 pb-4 border-b ${plan.popular ? "border-white/12" : "border-[#E4E8F0]"}`}>
                  <span className={`inline-flex items-center gap-1.5 font-spec text-[11px] font-bold px-3 py-1 rounded-full ${
                    plan.popular ? "bg-[#10E5B2]/15 text-[#10E5B2]" : "bg-[#F3EEFF] text-[#7C3AED]"
                  }`}>
                    {plan.turnaround}
                  </span>
                  <p className={`text-xs mt-2.5 font-semibold ${plan.popular ? "text-[#CBD5E1]" : "text-[#3F4E6B]"}`}>
                    {plan.subtitle}
                  </p>
                </div>

                <ul className="space-y-2.5 mb-7">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2.5 text-sm ${plan.popular ? "text-white/90" : "text-[#3F4E6B]"}`}>
                      <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${plan.popular ? "text-[#10E5B2]" : "text-[#059669]"}`} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <a
                  href={`${webAppBase}${webAppBase.includes("?") ? "&" : "?"}service=${plan.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackBookingConversion(plan.name, { turnaround: plan.turnaround, price: plan.price });
                  }}
                  className={`w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 text-sm font-bold rounded-full transition-colors ${
                    plan.popular
                      ? "spinzo-btn-light"
                      : "bg-[#F3EEFF] text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white"
                  }`}
                >
                  Book {plan.name}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href={`/services/${plan.slug}`}
                  className={`block text-center text-xs font-bold transition-colors py-1 ${
                    plan.popular ? "text-[#94A3B8] hover:text-[#10E5B2]" : "text-[#64748B] hover:text-[#7C3AED]"
                  }`}
                >
                  See details →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12 pt-8 border-t border-[#E4E8F0] max-w-2xl mx-auto">
          <p className="text-sm text-[#3F4E6B] mb-3 font-medium">
            All orders include free doorstep pickup &amp; delivery · 2× garment protection guarantee
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7C3AED] hover:underline"
            >
              Complete Itemized Rate Card
              <ArrowRight className="w-4 h-4" />
            </Link>
            <span className="text-[#CBD5E1]">·</span>
            <Link
              href="/laundry-charges-bangalore"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#160C28] hover:text-[#7C3AED] transition-colors"
            >
              Compare Bangalore Laundry Charges
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
