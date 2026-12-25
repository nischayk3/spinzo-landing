import { Navbar } from "@/components/Navbar";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { BookingCTA } from "@/components/BookingCTA";
import { Check, TrendingDown, Zap } from "lucide-react";
import { SERVICE_LOCATIONS } from "@/lib/locations";

export const metadata = {
  title: 'Monthly Laundry Subscription in Bangalore | Spinzo Pass',
  description: 'Save up to 25% with Spinzo Pass monthly laundry plans from ₹1,499/mo. Free weekly pickups & priority delivery across South Bangalore. No minimums.',
  alternates: {
    canonical: 'https://spinzonow.com/subscriptions'
  },
  openGraph: {
    title: 'Spinzo Pass — Save 25% on Laundry Every Month',
    description: 'Fixed monthly laundry plans starting ₹1,499/mo. Free weekly pickups, no minimums, priority processing across South Bangalore.',
    url: 'https://spinzonow.com/subscriptions',
    siteName: 'Spinzo',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://spinzonow.com/SpinZo.png',
        width: 512,
        height: 512,
        alt: 'Spinzo Pass Monthly Laundry Subscription Bangalore',
      },
    ],
  },
};

const locations = SERVICE_LOCATIONS.map(l => l.name);
const locationSentence = locations.slice(0, 6).join(', ') + ' and ' + (locations.length - 6) + ' more neighborhoods';

const subscriptionFaqs = [
  {
    question: 'Can I skip a week or pause if I travel?',
    answer: 'Yes — you can pause or cancel anytime with zero lock-in contracts. Unused pickups roll over as Spinzo credit.',
  },
  {
    question: 'What if I exceed my monthly garment limit?',
    answer: 'Extra garments beyond your plan allowance are billed at 20% off our standard pay-per-order rates. Most subscribers stay comfortably within their monthly allowance.',
  },
  {
    question: 'Can I upgrade or switch plans mid-month?',
    answer: 'Yes! You can upgrade anytime and we prorate the difference automatically. Downgrades take effect on your next monthly cycle.',
  },
  {
    question: 'Is Spinzo Pass available in Koramangala, HSR Layout, BTM, Kudlu, JP Nagar & Jayanagar?',
    answer: `Yes. Spinzo Pass covers ${locationSentence}. Enter your address in the Spinzo app to confirm your weekly pickup slot.`,
  },
];

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: subscriptionFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};

export default function SubscriptionsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F3] text-[#160C28]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Navbar />
      <main className="flex-1">
        {/* Sunlit Hero */}
        <section className="pt-10 pb-12 md:pt-14 md:pb-16 text-center">
          <div className="max-w-4xl mx-auto px-5 md:px-8">
            <span className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F3EEFF]">
              <Zap size={13} /> SPINZO PASS · AUTOPILOT WARDROBE
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-[-0.035em] leading-[1.02] text-[#160C28] mb-5 font-display">
              Put your laundry on{" "}
              <em className="font-editorial font-normal italic text-[#7C3AED]">
                autopilot.
              </em>
            </h1>
            <p className="text-base sm:text-lg text-[#3F4E6B] leading-[1.65] mb-6 max-w-2xl mx-auto">
              Fixed monthly plans for busy professionals, couples, and families across South Bangalore. Free scheduled weekly pickups, priority turnaround, and <strong className="text-[#7C3AED]">up to 25% savings</strong> every month.
            </p>
            <p className="font-spec text-xs font-semibold text-[#64748B] mb-5">
              AVAILABLE IN {locationSentence.toUpperCase()}
            </p>
            <div className="flex flex-wrap justify-center gap-2 text-xs font-semibold text-[#160C28]">
              <span className="bg-white px-3.5 py-1.5 rounded-full shadow-xs border border-[#E4E8F0]">✓ Zero minimum load</span>
              <span className="bg-white px-3.5 py-1.5 rounded-full shadow-xs border border-[#E4E8F0]">✓ Pause anytime</span>
              <span className="bg-white px-3.5 py-1.5 rounded-full shadow-xs border border-[#E4E8F0]">✓ Free weekly pickup</span>
              <span className="bg-white px-3.5 py-1.5 rounded-full shadow-xs border border-[#E4E8F0]">✓ Priority processing</span>
            </div>
          </div>
        </section>

        {/* Subscription Tiers (Horizontal snap-scroll on Mobile, 3-col Grid on Tablet/Desktop) */}
        <section className="pb-16">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="flex md:hidden items-center justify-between mb-3 px-1">
              <span className="font-spec text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#475569]">
                SWIPE TO COMPARE PLANS
              </span>
              <span className="font-spec text-[10.5px] font-bold text-[#7C3AED]">
                3 PASSES →
              </span>
            </div>
            <div className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-px-4 gap-4 sm:gap-6 lg:gap-8 -mx-5 px-5 md:mx-0 md:px-0 pt-5 md:pt-0 pb-4 md:pb-0 max-w-6xl md:mx-auto items-stretch no-scrollbar">
              {/* Plan 1: Bachelor */}
              <div className="spinzo-card spinzo-card-hover rounded-[30px] p-7 sm:p-8 flex flex-col w-[84vw] sm:w-[62vw] md:w-auto shrink-0 snap-center">
                <span className="font-spec text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] mb-2">
                  SOLO PROFESSIONAL
                </span>
                <h2 className="text-2xl font-extrabold text-[#160C28] font-display mb-1">Bachelor Plan</h2>
                <p className="text-[#64748B] text-sm mb-6">Built for individuals &amp; PG residents</p>
                <div className="mb-6 pb-6 border-b border-[#E4E8F0]">
                  <span className="text-4xl font-extrabold text-[#160C28] font-display">₹1,499</span>
                  <span className="text-[#64748B] text-sm font-semibold"> / month</span>
                </div>
                <ul className="space-y-3.5 mb-8 flex-1 text-sm text-[#3F4E6B] font-medium">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-[#059669] shrink-0" /> Up to 30 garments per month
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-[#059669] shrink-0" /> Wash &amp; Steam Iron included
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-[#059669] shrink-0" /> 4 free scheduled doorstep pickups
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-[#059669] shrink-0" /> Saves ~₹500/mo vs pay-per-order
                  </li>
                </ul>
                <BookingCTA
                  href="https://spinzo.in/?plan=bachelor&coupon=SPINZO100"
                  planName="Spinzo Pass - Bachelor Plan"
                  extra={{ price: 1499 }}
                  className="w-full block text-center py-3.5 px-5 bg-[#F3EEFF] text-[#7C3AED] font-bold rounded-full hover:bg-[#7C3AED] hover:text-white transition-colors text-sm"
                >
                  Start Bachelor Pass →
                </BookingCTA>
              </div>

              {/* Plan 2: Featured Midnight Cobalt Couples Pass */}
              <div className="rounded-[30px] p-7 sm:p-8 bg-[#140A26] text-white shadow-[0_28px_60px_-14px_rgba(20,10,38,0.45)] border border-[#10E5B2]/30 relative md:-translate-y-3 flex flex-col w-[84vw] sm:w-[62vw] md:w-auto shrink-0 snap-center">
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FFB324] text-[#160C28] font-spec text-[10.5px] font-extrabold px-4 py-1 rounded-full uppercase tracking-[0.08em] shadow-md">
                  MOST POPULAR
                </div>
                <span className="font-spec text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#10E5B2] mb-2">
                  2 WORKING PROFESSIONALS
                </span>
                <h2 className="text-2xl font-extrabold text-white font-display mb-1">Couples Plan</h2>
                <p className="text-[#94A3B8] text-sm mb-6">Effortless weekly wardrobe care for two</p>
                <div className="mb-6 pb-6 border-b border-white/12">
                  <span className="text-4xl font-extrabold text-white font-display">₹2,499</span>
                  <span className="text-[#94A3B8] text-sm font-semibold"> / month</span>
                </div>
                <ul className="space-y-3.5 mb-8 flex-1 text-sm text-white/90 font-medium">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-[#10E5B2] shrink-0" /> Up to 60 garments per month
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-[#10E5B2] shrink-0" /> Wash &amp; Steam Iron included
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-[#10E5B2] shrink-0" /> 1 Free Blanket Wash every month
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-[#10E5B2] shrink-0" /> 4 free scheduled doorstep pickups
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-[#10E5B2] shrink-0" /> Saves ~₹900/mo vs pay-per-order
                  </li>
                </ul>
                <BookingCTA
                  href="https://spinzo.in/?plan=couples&coupon=SPINZO100"
                  planName="Spinzo Pass - Couples Plan"
                  extra={{ price: 2499 }}
                  className="spinzo-btn-light w-full block text-center py-3.5 px-5 font-extrabold rounded-full text-sm"
                >
                  Start Couples Pass →
                </BookingCTA>
              </div>

              {/* Plan 3: Family */}
              <div className="spinzo-card spinzo-card-hover rounded-[30px] p-7 sm:p-8 flex flex-col w-[84vw] sm:w-[62vw] md:w-auto shrink-0 snap-center">
                <span className="font-spec text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] mb-2">
                  FULL HOUSEHOLD
                </span>
                <h2 className="text-2xl font-extrabold text-[#160C28] font-display mb-1">Family Plan</h2>
                <p className="text-[#64748B] text-sm mb-6">Heavy weekly laundry, zero weekend chores</p>
                <div className="mb-6 pb-6 border-b border-[#E4E8F0]">
                  <span className="text-4xl font-extrabold text-[#160C28] font-display">₹3,999</span>
                  <span className="text-[#64748B] text-sm font-semibold"> / month</span>
                </div>
                <ul className="space-y-3.5 mb-8 flex-1 text-sm text-[#3F4E6B] font-medium">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-[#059669] shrink-0" /> Up to 100 garments per month
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-[#059669] shrink-0" /> Wash &amp; Steam Iron included
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-[#059669] shrink-0" /> 2 Free Blanket Washes every month
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-[#059669] shrink-0" /> 8 free doorstep pickups (bi-weekly)
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-[#059669] shrink-0" /> Saves ~₹1,500/mo vs pay-per-order
                  </li>
                </ul>
                <BookingCTA
                  href="https://spinzo.in/?plan=family&coupon=SPINZO100"
                  planName="Spinzo Pass - Family Plan"
                  extra={{ price: 3999 }}
                  className="w-full block text-center py-3.5 px-5 bg-[#F3EEFF] text-[#7C3AED] font-bold rounded-full hover:bg-[#7C3AED] hover:text-white transition-colors text-sm"
                >
                  Start Family Pass →
                </BookingCTA>
              </div>
            </div>
          </div>
        </section>

        {/* Savings Breakdown */}
        <section className="py-16 bg-[#F3EEFF] border-y border-[#160C28]/6">
          <div className="max-w-5xl mx-auto px-5 md:px-8">
            <div className="text-center mb-10">
              <span className="inline-flex items-center gap-1.5 font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] bg-white px-3.5 py-1 rounded-full mb-3">
                <TrendingDown className="w-4 h-4 text-[#059669]" /> MONTHLY SAVINGS MATH
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#160C28] font-display mb-2">
                Why Bangalore regulars switch to Pass
              </h2>
              <p className="text-[#3F4E6B] text-sm sm:text-base max-w-xl mx-auto">
                Compare a typical South Bangalore working professional&apos;s monthly laundry spend with and without Spinzo Pass.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="spinzo-card rounded-[26px] p-7">
                <h3 className="font-extrabold text-[#160C28] mb-4 text-lg font-display flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" /> Ad-Hoc Pay-Per-Order
                </h3>
                <ul className="space-y-3 text-[#3F4E6B] text-sm">
                  <li className="flex justify-between gap-2"><span>Wash &amp; Iron (3 orders × 4 kg @ ₹140/kg)</span> <span className="font-bold text-[#160C28]">₹1,680</span></li>
                  <li className="flex justify-between gap-2"><span>Extra Steam Ironing (30 pcs @ ₹10/pc)</span> <span className="font-bold text-[#160C28]">₹300</span></li>
                  <li className="flex justify-between gap-2"><span>Manual booking &amp; standard queue</span> <span className="text-[#64748B]">Every week</span></li>
                  <li className="flex justify-between border-t border-[#E4E8F0] pt-3"><span className="font-bold text-[#160C28]">Total per month</span> <span className="font-extrabold text-[#DC2626] text-lg">₹1,980+</span></li>
                </ul>
              </div>
              <div className="rounded-[26px] p-7 bg-[#140A26] text-white shadow-xl border border-[#10E5B2]/25">
                <h3 className="font-extrabold text-white mb-4 text-lg font-display flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10E5B2]" /> Spinzo Pass Bachelor Plan
                </h3>
                <ul className="space-y-3 text-white/85 text-sm">
                  <li className="flex justify-between gap-2"><span>Up to 30 garments — Wash &amp; Steam Iron</span> <span className="font-bold text-white">Included</span></li>
                  <li className="flex justify-between gap-2"><span>Zero 5 kg minimum order constraint</span> <span className="font-bold text-white">Included</span></li>
                  <li className="flex justify-between gap-2"><span>4 scheduled weekly priority pickups</span> <span className="text-[#10E5B2] font-bold">Automatic</span></li>
                  <li className="flex justify-between border-t border-white/15 pt-3"><span className="font-bold text-white">Total per month</span> <span className="font-extrabold text-[#10E5B2] text-xl">₹1,499</span></li>
                </ul>
                <p className="font-spec text-[11px] text-[#10E5B2] mt-4 font-semibold">
                  SAVES ~₹480+/MO · ~₹50/GARMENT ALL-INCLUSIVE · PAUSE ANYTIME
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How Spinzo Pass Works */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-5 md:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-[#160C28] mb-10 font-display">
              How Spinzo Pass Works
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
              {[
                { num: "01", title: "Pick a Plan", desc: "Bachelor, Couples, or Family" },
                { num: "02", title: "Set Your Day", desc: "Fixed weekly pickup window" },
                { num: "03", title: "We Handle It", desc: "Solo wash, steam press & fold" },
                { num: "04", title: "Zero Chores", desc: "Auto-pickup, crisp return" },
              ].map((s) => (
                <div key={s.num} className="spinzo-card rounded-[24px] p-6 text-left">
                  <span className="font-spec text-xs font-extrabold text-[#7C3AED] bg-[#F3EEFF] px-3 py-1 rounded-full inline-block mb-3">
                    STEP {s.num}
                  </span>
                  <h3 className="font-extrabold text-[#160C28] font-display text-lg mb-1">{s.title}</h3>
                  <p className="text-sm text-[#3F4E6B]">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subscription FAQ */}
        <section className="py-16 bg-[#FAF8F3] border-t border-[#E4E8F0]">
          <div className="max-w-3xl mx-auto px-5 md:px-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#160C28] mb-8 text-center font-display">
              Subscription Questions, Answered
            </h2>
            <div className="space-y-4">
              {subscriptionFaqs.map((faq) => (
                <div key={faq.question} className="spinzo-card rounded-[22px] p-6">
                  <h3 className="font-bold text-[#160C28] mb-1.5 text-base font-display">{faq.question}</h3>
                  <p className="text-sm text-[#3F4E6B] leading-relaxed">{faq.answer}</p>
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
