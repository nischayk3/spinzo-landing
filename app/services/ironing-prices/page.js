import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FinalCTA } from "@/components/FinalCTA";
import { BookingCTA } from "@/components/BookingCTA";

export const metadata = {
  title: "₹10/Shirt Steam Ironing in Bangalore (2027 Prices) | 30-Min Pickup",
  description:
    "Commercial vacuum steam ironing (istri) near you from ₹10/shirt, ₹30 kurti, ₹50 saree. Zero coal-iron shine, 30-min doorstep pickup. ₹300 off (SPINZO100).",
  alternates: { canonical: "https://spinzonow.com/services/ironing-prices" },
  openGraph: {
    title: "₹10/Shirt Steam Ironing in Bangalore (2027 Prices) | 30-Min Pickup",
    description:
      "Commercial vacuum steam ironing (istri) near you from ₹10/shirt, ₹30 kurti, ₹50 saree. Zero coal-iron shine, 30-min doorstep pickup. ₹300 off (SPINZO100).",
    url: "https://spinzonow.com/services/ironing-prices",
    siteName: "Spinzo",
    locale: "en_IN",
    type: "website",
  },
};

const IRONING_RATES = [
  {
    garment: "Shirts, T-Shirts, Trousers, Chinos & Jeans",
    ourRate: "₹10 / piece",
    localRate: "₹10–15 / piece (walk-in)",
    turnaround: "12–24 working hrs",
  },
  {
    garment: "Long Kurtis, Kurtas & Ethnic Tops",
    ourRate: "₹30 / piece",
    localRate: "₹20–30 / piece (walk-in)",
    turnaround: "12–24 working hrs",
  },
  {
    garment: "Sarees & Unstructured Blazers (Steam Press)",
    ourRate: "₹50 / piece",
    localRate: "₹40–70 / piece (walk-in)",
    turnaround: "24 working hrs",
  },
];

const PRICING_FAQS = [
  {
    q: "How much does steam ironing a shirt cost in Bangalore with Spinzo?",
    a: "Spinzo charges ₹10 per piece for shirts, t-shirts, trousers, chinos, and jeans using pressurized commercial vacuum-table steam presses. Minimum order is 10 pieces, with free doorstep pickup and delivery on 20+ pieces.",
  },
  {
    q: "How does Spinzo match local ₹10 istri shop rates while offering steam pressing?",
    a: "Because we operate our own centralized steam-pressing tables at our Silk Board / BTM 1st Stage hub rather than outsourcing to third-party vendors, you get commercial steam pressing at ₹10/piece without carrying clothes down the street or risking coal-iron burn shine.",
  },
  {
    q: "Do you steam press sarees and kurtas?",
    a: "Yes. Long kurtas and ethnic tops are ₹30 per piece, and cotton, linen, chiffon, or daily sarees are steam pressed at ₹50 per piece with zero safety-pin holes.",
  },
  {
    q: "What is vacuum-table steam ironing vs a roadside coal or dry iron?",
    a: "Pressurized steam relaxes cotton and linen fibers without crushing them under an overheated metal plate. That eliminates permanent glossy shine marks on dark formal trousers, prevents soot stains, and holds a crisp crease 2 to 3 times longer.",
  },
  {
    q: "What is the minimum order for ironing-only pickups?",
    a: "Our Steam Ironing service has a 10-piece minimum order, and doorstep pickup and delivery are completely free on orders of 20+ pieces (or when combined with any Wash & Fold load or active Spinzo Pass).",
  },
  {
    q: "Which South Bangalore neighborhoods do you cover for steam ironing?",
    a: "We serve all 20 South Bangalore zones including BTM Layout (1st & 2nd Stage), HSR Layout, Koramangala, Kudlu, Jayanagar, JP Nagar, Silk Board, Bommanahalli, Bellandur, Sarjapur Road, and Electronic City.",
  },
];

export default function IroningPricesPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://spinzonow.com" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://spinzonow.com/services" },
      {
        "@type": "ListItem",
        position: 3,
        name: "Steam Ironing Prices Bangalore",
        item: "https://spinzonow.com/services/ironing-prices",
      },
    ],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PRICING_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F3]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main>
        <section className="pt-12 pb-12 md:pt-16 md:pb-16 bg-[#FAF8F3] border-b border-[#E4E0D8]">
          <div className="max-w-4xl mx-auto px-5 md:px-8">
            <span className="font-spec text-xs font-semibold uppercase tracking-[0.12em] text-[#7C3AED] mb-3 block">
              STEAM IRONING RATE CARD · BENGALURU
            </span>
            <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#141316] mb-4 font-display">
              Commercial Steam Ironing from ₹10 / Piece
            </h1>
            <p className="text-base md:text-lg text-[#57534E] leading-relaxed max-w-2xl mb-6">
              Pressurized vacuum-table steam finishing picked up from your flat door. Zero charcoal-iron shine marks on dark trousers, zero burnt collars, and zero plastic tag pins.
            </p>
            <div className="flex flex-wrap items-center gap-3 mb-7 font-spec text-xs">
              <span className="bg-white px-3.5 py-2 rounded-sm border border-[#D6D1C7] font-semibold text-[#141316]">
                SHIRTS &amp; TROUSERS: ₹10/PC
              </span>
              <span className="bg-white px-3.5 py-2 rounded-sm border border-[#D6D1C7] font-semibold text-[#141316]">
                LONG KURTAS: ₹30/PC
              </span>
              <span className="bg-white px-3.5 py-2 rounded-sm border border-[#D6D1C7] font-semibold text-[#141316]">
                SAREES: ₹50/PC
              </span>
              <span className="bg-[#EFECE4] px-3.5 py-2 rounded-sm border border-[#D6D1C7] text-[#57534E]">
                MIN 10 PCS · FREE PICKUP ON 20+ PCS
              </span>
            </div>

            <BookingCTA
              href="https://spinzo.in/?service=steam-ironing&coupon=SPINZO100"
              planName="Ironing Prices Hero Web"
              extra={{ service: "steam-ironing" }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-semibold text-sm transition-colors"
            >
              Schedule Steam Ironing Pickup →
            </BookingCTA>
          </div>
        </section>

        <section className="py-14 bg-white border-b border-[#E4E0D8]">
          <div className="max-w-4xl mx-auto px-5 md:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#141316] mb-3 font-display">
              Itemized Steam Ironing Charges
            </h2>
            <p className="text-[#57534E] text-sm mb-6">
              Consistent pricing across all 20 South Bangalore neighborhoods. Minimum 10 pieces per order.
            </p>
            <div className="overflow-x-auto border border-[#D6D1C7] rounded-sm">
              <table className="w-full text-sm bg-white">
                <thead>
                  <tr className="bg-[#EFECE4] border-b border-[#D6D1C7] font-spec text-xs uppercase">
                    <th className="py-3.5 px-5 text-left font-bold text-[#141316]">Garment Category</th>
                    <th className="py-3.5 px-5 text-left font-bold text-[#7C3AED]">SpinZo Steam Press</th>
                    <th className="py-3.5 px-5 text-left font-bold text-[#57534E]">Corner Coal Shop</th>
                    <th className="py-3.5 px-5 text-left font-bold text-[#141316]">Turnaround</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E0D8]">
                  {IRONING_RATES.map((r) => (
                    <tr key={r.garment}>
                      <td className="py-3.5 px-5 font-semibold text-[#141316]">{r.garment}</td>
                      <td className="py-3.5 px-5 font-spec font-bold text-[#7C3AED]">{r.ourRate}</td>
                      <td className="py-3.5 px-5 text-[#57534E]">{r.localRate}</td>
                      <td className="py-3.5 px-5 font-spec text-xs text-[#57534E]">{r.turnaround}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6">
              <Link href="/pricing" className="text-sm font-semibold text-[#7C3AED] hover:underline">
                View Full Per-Kg Wash &amp; Fold and Wash &amp; Iron Rate Card →
              </Link>
            </div>
          </div>
        </section>

        <section className="py-14 bg-[#FAF8F3]">
          <div className="max-w-3xl mx-auto px-5 md:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#141316] mb-6 font-display">
              Steam Ironing Questions
            </h2>
            <div className="space-y-3">
              {PRICING_FAQS.map((faq) => (
                <div key={faq.q} className="bg-white rounded-sm p-5 border border-[#D6D1C7]">
                  <h3 className="font-bold text-[#141316] text-sm mb-1.5">{faq.q}</h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
