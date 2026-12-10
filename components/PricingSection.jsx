"use client";
import { motion } from "framer-motion";
import { CheckCircle2, Zap, Shirt, Wind, Sparkles, BedDouble, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";

const pricingPlans = [
  {
    name: "Wash & Fold",
    slug: "wash-and-fold",
    price: "₹85",
    unit: "/ kg",
    icon: Zap,
    turnaround: "6–12 Hours",
    subtitle: "Everyday wear & casuals",
    features: [
      "Separately washed (zero mixing)",
      "Free 30-min doorstep pickup",
      "Digital weighing at doorstep",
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
    turnaround: "24–48 Hours",
    subtitle: "Office wear & formals",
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
    subtitle: "Min 10 pcs · Crisp steam press",
    features: [
      "High-pressure steam press (zero burn)",
      "Kurtis/Ethnic ₹30 · Sarees/Blazers ₹50",
      "Safe on silks & delicates",
      "Free doorstep pickup & delivery",
    ],
    popular: false,
  },
  {
    name: "Dry Cleaning",
    slug: "dry-cleaning",
    price: "₹79",
    unit: "+ / pc",
    icon: Sparkles,
    turnaround: "24–48 Hours",
    subtitle: "Suits, sarees & delicates",
    features: [
      "Fabric-safe solvent care",
      "Specialized stain spotting",
      "Hand-finished pressing",
      "Protective garment covers",
    ],
    popular: false,
  },
  {
    name: "Blanket Wash",
    slug: "blanket-wash",
    price: "₹299",
    unit: "+ / item",
    icon: BedDouble,
    turnaround: "24–48 Hours",
    subtitle: "Comforters, quilts & heavy linens",
    features: [
      "Deep allergen & dust sanitization",
      "Gentle high-capacity cycle",
      "Ultra-soft fluff drying",
      "Free doorstep pickup & delivery",
    ],
    popular: false,
  },
];

export const PricingSection = () => {
  const webAppBase = useTrackedUrl("https://spinzo.in/");

  return (
    <section id="pricing" className="py-16 lg:py-24 bg-gradient-to-b from-white to-[#FAF7FF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-14 max-w-3xl mx-auto"
        >
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#994BFF] mb-2.5 block">
            100% Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1F0B3F] mb-4 font-display">
            Honest Rates. Zero Hidden Charges.
          </h2>
          <p className="text-base md:text-lg text-zinc-700 leading-relaxed">
            Every order is digitally weighed at your doorstep with free 30-minute pickup and return delivery across South Bangalore.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className={`relative bg-white rounded-2xl p-6 border transition-all duration-200 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between ${
                plan.popular
                  ? "border-[#994BFF] shadow-lg shadow-purple-500/15 ring-1 ring-[#994BFF]/20"
                  : "border-purple-100 shadow-sm"
              }`}
            >
              <div>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#994BFF] text-white text-[11px] font-bold px-3.5 py-1 rounded-full whitespace-nowrap shadow-sm">
                    Most Popular
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-lg font-bold text-[#1F0B3F] font-display">{plan.name}</h3>
                  <div className="w-8 h-8 rounded-lg bg-purple-50 text-[#994BFF] flex items-center justify-center shrink-0">
                    <plan.icon className="w-4 h-4" />
                  </div>
                </div>

                {/* Clear Price Display */}
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-3xl font-extrabold text-[#1F0B3F] font-display tabular-nums">
                    {plan.price}
                  </span>
                  <span className="text-xs font-semibold text-zinc-500">{plan.unit}</span>
                </div>

                <div className="mb-5 pb-4 border-b border-purple-100/70">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#994BFF] bg-purple-50 px-2.5 py-1 rounded-full">
                    {plan.turnaround}
                  </span>
                  <p className="text-xs text-zinc-600 mt-2 font-medium">{plan.subtitle}</p>
                </div>

                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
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
                  className={`w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-xl transition-colors duration-200 ${
                    plan.popular
                      ? "bg-[#994BFF] text-white hover:bg-[#8233EC] shadow-md shadow-purple-500/20"
                      : "bg-purple-50 text-[#994BFF] hover:bg-[#994BFF] hover:text-white"
                  }`}
                >
                  Book {plan.name}
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <Link
                  href={`/services/${plan.slug}`}
                  className="block text-center text-xs font-medium text-zinc-500 hover:text-[#994BFF] transition-colors py-1"
                >
                  View details
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12 pt-8 border-t border-purple-100/70 max-w-2xl mx-auto">
          <p className="text-sm text-zinc-600 mb-3">
            All orders include free doorstep pickup &amp; delivery · 2× garment protection guarantee
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#994BFF] hover:text-[#7A28E0] transition-colors"
            >
              View Complete Itemized Rate Card
              <ArrowRight className="w-4 h-4" />
            </Link>
            <span className="text-zinc-300">·</span>
            <Link
              href="/laundry-charges-bangalore"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-700 hover:text-[#994BFF] transition-colors"
            >
              Compare Bangalore Laundry Charges
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
