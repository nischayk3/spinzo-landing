import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FinalCTA } from "@/components/FinalCTA";
import { PricingSection } from "@/components/PricingSection";
import { LaundryCalculator } from "@/components/LaundryCalculator";
import { BookingCTA } from "@/components/BookingCTA";
import { Clock, ShieldCheck, Sparkles, Truck } from "lucide-react";

export const metadata = {
  title: 'Laundry Prices Bangalore | Wash & Fold ₹85/kg, Iron ₹10/pc | Spinzo',
  description: 'Transparent Bangalore laundry pricing: Wash & Fold ₹85/kg, Wash & Iron ₹140/kg, Steam Ironing ₹10/pc, Shoe Clean ₹150+, Blanket Wash ₹299. Free 30-min pickup.',
  keywords: [
    'laundry cost Bangalore',
    'laundry charges per kg Bangalore',
    'wash and fold price per kg',
    'iron charges Bangalore',
    'how much does ironing cost',
    'ironing cost per shirt',
    'dry cleaning price list Bangalore',
    'dry cleaning rates bangalore',
    'saree dry cleaning cost',
    'shoe cleaning price bangalore',
    'suit dry cleaning cost bangalore',
    'blanket dry cleaning price',
    'laundry price list bangalore',
    'istri charges near me'
  ],
  alternates: {
    canonical: 'https://spinzonow.com/pricing',
  },
  openGraph: {
    title: 'Spinzo Laundry Pricing Bangalore — Wash & Fold ₹85/kg, Iron ₹10/pc',
    description: '100% transparent weight-based laundry, steam ironing, and stain care pricing with free 30-minute pickup.',
    url: 'https://spinzonow.com/pricing',
    siteName: 'Spinzo',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://spinzonow.com/SpinZo.png',
        width: 512,
        height: 512,
        alt: 'Spinzo Laundry Pricing Rate Card Bangalore',
      },
    ],
  },
};

const detailedItemRates = [
  { category: 'Daily Laundry (Per Kg)', items: [
    { name: 'Wash & Fold (Daily Casuals, Gym Wear, Towels — min 5 kg)', rate: '₹85 / kg', turnaround: '24 Working Hrs (Express 6–8 Hrs)' },
    { name: 'Wash & Iron (Formals, Office Shirts, Kurtas — min 5 kg)', rate: '₹140 / kg', turnaround: '24 Working Hrs' },
    { name: 'Premium Care (Whites, Silks, Linens, Delicates — min 5 kg)', rate: '₹200 / kg', turnaround: '24–48 Working Hrs' },
  ]},
  { category: 'Steam Ironing / Pressing (Per Piece · Min 10 Pcs)', items: [
    { name: 'Shirts, T-Shirts, Trousers & Jeans', rate: '₹10 / piece', turnaround: '24 Working Hrs' },
    { name: 'Long Kurtis & Ethnic Wear', rate: '₹30 / piece', turnaround: '24 Working Hrs' },
    { name: 'Sarees & Blazers (Steam Press)', rate: '₹50 / piece', turnaround: '24 Working Hrs' },
  ]},
  { category: 'Home Linens & Footwear', items: [
    { name: 'Single Blanket / Comforter Deep Clean', rate: '₹299 / piece', turnaround: '24–48 Working Hrs' },
    { name: 'Double Quilt / Heavy Blanket Deep Clean', rate: '₹399 / piece', turnaround: '24–48 Working Hrs' },
    { name: 'Crocs, Sandals, Slippers & Slides Clean', rate: '₹150 / pair', turnaround: '24–48 Working Hrs' },
    { name: 'Canvas & Sports Sneakers Revival', rate: '₹300 / pair', turnaround: '24–48 Working Hrs' },
  ]},
];

const pricingFaqs = [
  {
    q: 'How does per-kg laundry pricing work?',
    a: 'When our delivery partner arrives at your doorstep, your clothes are weighed directly in front of you using a certified digital scale. You only pay for the exact weight. No hidden weighing adjustments.'
  },
  {
    q: 'Are there any pickup or delivery charges?',
    a: 'No! Doorstep pickup and delivery are 100% free across all our South Bangalore service areas (Koramangala, HSR Layout, BTM Layout, Jayanagar, JP Nagar, and surroundings).'
  },
  {
    q: 'What is the minimum order value?',
    a: 'For Wash & Fold, Wash & Iron, and Premium Care, the minimum load is 5 kg. For Steam Ironing, the minimum order is 10 pieces (with free pickup on 20+ pieces). For Blanket Wash and Shoe Cleaning, there is no minimum quantity requirement.'
  },
  {
    q: 'How fast can I get my clothes back?',
    a: 'Express Wash & Fold is delivered back in 6–8 hours. Standard Wash & Fold, Wash & Iron, and Steam Ironing take 12–24 working hours, while Blanket Wash and Shoe Cleaning take 24–48 working hours.'
  },
  {
    q: 'What happens if a garment is lost or damaged?',
    a: 'Spinzo provides a 100% safety guarantee. In the extremely rare event of any fabric damage, we offer compensation up to 2x the service value.'
  }
];

export default function PricingPage() {
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://spinzonow.com' },
      { '@type': 'ListItem', position: 2, name: 'Pricing', item: 'https://spinzonow.com/pricing' }
    ]
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pricingFaqs.map(faq => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a
      }
    }))
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F3] text-[#160C28]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <Navbar />

      <main className="flex-1">
        {/* Sunlit Header */}
        <section className="pt-10 pb-12 md:pt-14 md:pb-16">
          <div className="max-w-7xl mx-auto px-5 md:px-8 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F3EEFF] px-4 py-1.5 font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] mb-4">
              <Sparkles size={13} />
              100% TRANSPARENT RATES · ZERO HIDDEN COSTS
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-[-0.035em] leading-[1.02] text-[#160C28] mb-5 font-display">
              Simple, honest{" "}
              <em className="font-editorial font-normal italic text-[#7C3AED]">
                laundry
              </em>{" "}
              pricing.
            </h1>
            <p className="text-base sm:text-lg text-[#3F4E6B] leading-[1.65] max-w-2xl mx-auto mb-7">
              Pay by the kilo or by the piece. Weighed live on a digital scale at your flat door, with free 30-minute pickup and delivery back in hours across South Bangalore.
            </p>

            <div className="flex flex-wrap justify-center items-center gap-3 mb-7">
              <BookingCTA
                href="https://spinzo.in/?coupon=SPINZO300"
                planName="Pricing Hero Schedule Pickup"
                className="spinzo-btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm"
              >
                Schedule 30-Min Pickup (Code: SPINZO300) →
              </BookingCTA>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-6 text-sm font-semibold text-[#3F4E6B]">
              <div className="flex items-center gap-2">
                <Truck className="text-[#7C3AED]" size={18} />
                <span>Free Doorstep Pickup</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="text-[#7C3AED]" size={18} />
                <span>Pickup in 30 Mins</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-[#059669]" size={18} />
                <span>2x Damage Protection Guarantee</span>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Calculator & Pricing Cards */}
        <LaundryCalculator />
        <PricingSection />

        {/* Detailed Itemized Rate Card */}
        <section className="py-16 md:py-24 bg-white border-t border-[#E4E8F0]">
          <div className="max-w-5xl mx-auto px-5 md:px-8">
            <div className="text-center mb-12">
              <span className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] bg-[#F3EEFF] px-3.5 py-1 rounded-full mb-3 inline-block">
                FULL RATE CARD
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#160C28] font-display">
                Itemized Service Rates
              </h2>
              <p className="text-[#3F4E6B] text-sm sm:text-base mt-2">
                Clear prices for everyday garments, home woolens, and footwear care.
              </p>
            </div>

            <div className="space-y-6">
              {detailedItemRates.map((cat) => (
                <div key={cat.category} className="spinzo-card rounded-[26px] p-6 sm:p-7">
                  <h3 className="text-lg font-extrabold text-[#160C28] font-display mb-4 pb-3 border-b border-[#E4E8F0]">
                    {cat.category}
                  </h3>
                  <div className="divide-y divide-[#E4E8F0]">
                    {cat.items.map((item) => (
                      <div key={item.name} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                        <div>
                          <p className="text-sm font-bold text-[#160C28]">{item.name}</p>
                          <p className="text-xs text-[#64748B] mt-0.5">Turnaround: {item.turnaround}</p>
                        </div>
                        <span className="font-spec text-sm font-extrabold text-[#7C3AED] bg-[#F3EEFF] px-3.5 py-1.5 rounded-full self-start sm:self-center shrink-0">
                          {item.rate}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing FAQs */}
        <section className="py-16 md:py-20 bg-[#F3EEFF] border-t border-[#160C28]/6">
          <div className="max-w-4xl mx-auto px-5 md:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-[#160C28] font-display">
                Pricing Questions, Answered
              </h2>
              <p className="text-sm sm:text-base text-[#3F4E6B] mt-2">
                Everything you need to know about weighing, minimums, and payments.
              </p>
            </div>

            <div className="space-y-4">
              {pricingFaqs.map((faq) => (
                <div key={faq.q} className="spinzo-card rounded-[22px] p-6">
                  <h3 className="text-base font-bold text-[#160C28] font-display mb-2">{faq.q}</h3>
                  <p className="text-sm text-[#3F4E6B] leading-relaxed">{faq.a}</p>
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
