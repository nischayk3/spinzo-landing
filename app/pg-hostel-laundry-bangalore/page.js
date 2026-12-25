import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FinalCTA } from "@/components/FinalCTA";
import { BookingCTA } from "@/components/BookingCTA";
import { LaundryCalculator } from "@/components/LaundryCalculator";
import { CheckCircle2, Clock, Droplets, ShieldCheck, Building2, ArrowRight } from "lucide-react";

export const metadata = {
  title: "PG & Hostel Laundry Service Bangalore | ₹85/kg Gate Pickup | Spinzo",
  description:
    "Best PG, hostel & co-living laundry in South Bangalore (BTM, Koramangala, SG Palya, HSR, Electronic City). ₹85/kg, 30-min gate pickup, 100% separate wash, zero mixing.",
  alternates: {
    canonical: "https://spinzonow.com/pg-hostel-laundry-bangalore",
  },
  openGraph: {
    title: "PG & Hostel Laundry Service in Bangalore — 30-Min Gate Pickup | Spinzo",
    description:
      "Skip shared PG washing machine queues and damp monsoon racks. Separate RO-water wash, ₹85/kg, 6–8 hr Express or 12–24 working hr delivery.",
    url: "https://spinzonow.com/pg-hostel-laundry-bangalore",
    siteName: "Spinzo",
    locale: "en_IN",
    type: "website",
  },
};

const PG_HUBS = [
  { name: "BTM Layout (1st & 2nd Stage)", slug: "btm-layout", eta: "25 mins", note: "Narrow inner lanes & PG main gates covered" },
  { name: "SG Palya & Christ University", slug: "sg-palya", eta: "22 mins", note: "Hostel & student PG gate pickups daily" },
  { name: "Koramangala (Blocks 1–8)", slug: "koramangala", eta: "24 mins", note: "Stanza, Zolo, Colive & startup flats" },
  { name: "HSR Layout (Sectors 1–7)", slug: "hsr-layout", eta: "27 mins", note: "27th Main & Sector 1–6 co-living hubs" },
  { name: "Madiwala & Tavarekere", slug: "madiwala", eta: "20 mins", note: "Fastest dispatch from our Silk Board hub" },
  { name: "Electronic City (Phase 1 & 2)", slug: "electronic-city", eta: "38 mins", note: "Neeladri Road & Infosys/Wipro PG belt" },
];

const pgFaqs = [
  {
    q: "Do you pick up directly from PG and hostel gates?",
    a: "Yes. Our riders regularly collect from PG main gates, hostel receptions, and co-living spaces like Zolo, Stanza Living, and Colive across BTM, SG Palya, Koramangala, HSR, and Electronic City.",
  },
  {
    q: "Are my clothes washed separately from other PG residents?",
    a: "100% yes. Every order gets its own dedicated machine with RO-softened water. Your gym clothes, daily wear, and innerwear are never mixed with anyone else's load.",
  },
  {
    q: "How much does weekly PG laundry cost?",
    a: "Wash & Fold is ₹85/kg (min 5 kg = ₹425, roughly 20–25 everyday garments) with free 30-minute doorstep pickup. You can also save more with a monthly Spinzo Pass subscription.",
  },
  {
    q: "What if I book at 8 PM after office or college?",
    a: "Standard orders placed in the evening are delivered fresh and folded the next working day (12–24 working hours). Need clothes the same day? Choose Express (6–8 hours guaranteed).",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: pgFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function PgHostelLaundryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-14 pb-16 md:pt-20 md:pb-24 bg-[#140A26] text-white">
          <div className="max-w-5xl mx-auto px-5 md:px-8 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#10E5B2] mb-5">
              <Building2 className="w-3.5 h-3.5" />
              PG, Hostel &amp; Co-Living Laundry · South Bangalore
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight font-display leading-[1.08] mb-5">
              Skip the Broken PG Washing Machine.
            </h1>
            <p className="text-base sm:text-lg text-purple-100/80 max-w-2xl mx-auto leading-relaxed mb-8">
              30-minute gate pickup across BTM, Koramangala, SG Palya, HSR &amp; Electronic City. 100% separate RO-water wash, weighed live at your gate, zero prepaid wallet traps.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <BookingCTA
                href="https://spinzo.in/?intent=pg&coupon=SPINZO100"
                planName="PG Hostel Hero Gate Pickup"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold text-base transition-colors"
              >
                Schedule 30-Min Gate Pickup
                <ArrowRight className="w-4 h-4" />
              </BookingCTA>
              <Link
                href="/subscriptions"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-base transition-colors"
              >
                View Monthly Spinzo Pass
              </Link>
            </div>
          </div>
        </section>

        {/* Why PG Residents Switch */}
        <section className="py-16 bg-[#FAF8F3] border-b border-[#E4E8F0]">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#160C28] font-display text-center mb-10">
              Built for PG, Hostel &amp; Bachelor Life in Bangalore
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  icon: Droplets,
                  title: "Zero Shared-Machine Hygiene Ick",
                  desc: "Stop washing after 30 strangers in a rusty PG drum. Every SpinZo order runs in its own solo drum with RO-softened water.",
                },
                {
                  icon: Clock,
                  title: "No Damp Indoor Drying Racks",
                  desc: "Bangalore monsoon humidity makes PG room clothes smell sour. We tumble-dry cleanly and return clothes crisp & folded.",
                },
                {
                  icon: ShieldCheck,
                  title: "Gate Pickup · Pay Per Order",
                  desc: "Live digital weighing right at your PG gate. Pay via UPI after delivery — zero ₹3,000 prepaid lock-ins.",
                },
              ].map((item) => (
                <div key={item.title} className="bg-white rounded-3xl p-6 border border-[#E4E8F0] shadow-sm">
                  <div className="w-11 h-11 rounded-2xl bg-[#F3EEFF] text-[#7C3AED] flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#160C28] font-display mb-2">{item.title}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Top PG Belts Covered */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#160C28] font-display text-center mb-4">
              South Bangalore PG &amp; Co-Living Hubs We Cover
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 text-center max-w-2xl mx-auto mb-10">
              Serving Zolo, Stanza Living, Colive, Your-Space, and independent PGs across all major student and tech corridors.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {PG_HUBS.map((hub) => (
                <Link
                  key={hub.slug}
                  href={`/locations/${hub.slug}`}
                  className="group p-5 rounded-2xl bg-[#FAF8F3] border border-[#E4E8F0] hover:border-[#7C3AED] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="font-bold text-[#160C28] group-hover:text-[#7C3AED] transition-colors">
                        {hub.name}
                      </h3>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                        ~{hub.eta}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-600">{hub.note}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#7C3AED]">
                    Explore {hub.name.split(" ")[0]} Laundry <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Cost Calculator */}
        <LaundryCalculator defaultArea="btm-layout" />

        {/* Visible FAQs */}
        <section className="py-14 bg-[#FAF8F3] border-t border-[#E4E8F0]">
          <div className="max-w-3xl mx-auto px-5 md:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#160C28] font-display text-center mb-8">
              PG &amp; Hostel Laundry FAQs
            </h2>
            <div className="space-y-4">
              {pgFaqs.map((item) => (
                <div key={item.q} className="bg-white rounded-2xl p-6 border border-[#E4E8F0]">
                  <h3 className="text-base font-bold text-[#160C28] mb-2 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#7C3AED] mt-1 shrink-0" />
                    <span>{item.q}</span>
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed pl-6">{item.a}</p>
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
