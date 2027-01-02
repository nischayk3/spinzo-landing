import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FinalCTA } from "@/components/FinalCTA";
import { BookingCTA } from "@/components/BookingCTA";
import { COMPETITORS, COMPETITOR_SLUGS } from "@/lib/competitors";

const ALTERNATIVE_SLUGS = COMPETITOR_SLUGS.filter((s) => !['iztri', 'local-dhobi'].includes(s));

export const metadata = {
  title: 'Laundry Charges in Bangalore (2027 Rate Card): ₹85/kg & ₹10 Iron | SpinZo',
  description: '2027 Bangalore laundry rate card: ₹85/kg Wash & Fold, ₹10/pc Steam Iron, 30-min pickup & 6-hr express vs Tumbledry & LaundryMate. ₹300 off (SPINZO100).',
  alternates: { canonical: 'https://spinzonow.com/laundry-charges-bangalore' },
  openGraph: {
    title: 'Laundry Charges in Bangalore (2027 Rate Card): ₹85/kg & ₹10 Iron | SpinZo',
    description: '2027 Bangalore laundry rate card: ₹85/kg Wash & Fold, ₹10/pc Steam Iron, 30-min pickup & 6-hr express vs Tumbledry & LaundryMate. ₹300 off (SPINZO100).',
    url: 'https://spinzonow.com/laundry-charges-bangalore',
    siteName: 'Spinzo',
    locale: 'en_IN',
    type: 'website',
  },
};

const competitors = [
  { name: 'Spinzo', tag: 'Fastest & Best Value', color: 'bg-[#10E5B2] text-[#064E3B]', ours: true,
    washFold: '₹85/kg', washIron: '₹140/kg', steamIron: '₹10/pc', dryClean: '₹140–200/kg (Wet-Wash)', blanket: '₹299+',
    pickup: '30 min', delivery: '6–12 hrs', minOrder: '5 kg (0 on Pass)', pickupCharge: 'Free' },
  { name: 'Tumbledry', tag: 'National Chain', color: 'bg-white/15 text-white/80',
    washFold: '₹25–40/pc (~₹160/kg)', washIron: '₹30–50/pc', steamIron: '₹15–25/pc', dryClean: '₹150+', blanket: '₹500+',
    pickup: 'Scheduled (next-day)', delivery: '24–48 hrs', minOrder: 'Per-piece', pickupCharge: 'Free' },
  { name: 'LaundroKart', tag: 'Since 2016', color: 'bg-white/15 text-white/80',
    washFold: '₹23/pc (~₹115/kg)', washIron: '₹28/pc', steamIron: '₹18/pc', dryClean: '₹99+', blanket: '₹350+',
    pickup: 'Scheduled', delivery: '4–5 days', minOrder: 'Per-piece', pickupCharge: '₹50' },
  { name: 'Washho', tag: 'Multi-City', color: 'bg-white/15 text-white/80',
    washFold: '₹89/kg', washIron: 'N/A', steamIron: '₹22/pc', dryClean: '₹99+', blanket: 'N/A',
    pickup: 'Scheduled', delivery: '72 hrs', minOrder: 'None', pickupCharge: 'Free' },
  { name: 'LaundryMate', tag: 'Funded App', color: 'bg-white/15 text-white/80',
    washFold: '₹140/kg', washIron: '₹180/kg', steamIron: '₹25/pc', dryClean: '₹129+', blanket: '₹450+',
    pickup: 'Scheduled', delivery: '24–48 hrs', minOrder: '5kg', pickupCharge: 'Free' },
];

export default function PriceComparisonPage() {
  const rows = [
    { label: 'Wash & Fold', key: 'washFold' },
    { label: 'Wash & Iron', key: 'washIron' },
    { label: 'Steam Ironing', key: 'steamIron' },
    { label: 'Dry-Clean Alt.', key: 'dryClean' },
    { label: 'Blanket Wash', key: 'blanket' },
    { label: 'Pickup Time', key: 'pickup' },
    { label: 'Delivery Time', key: 'delivery' },
    { label: 'Min Order', key: 'minOrder' },
    { label: 'Pickup Charge', key: 'pickupCharge' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F3] text-[#160C28]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Laundry Charges Bangalore: Complete Price Comparison",
          description: "Compare Bangalore laundry service prices across providers",
          breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://spinzonow.com" },
            { "@type": "ListItem", position: 2, name: "Laundry Charges Bangalore", item: "https://spinzonow.com/laundry-charges-bangalore" }
          ]}
        })
      }} />
      <Navbar />
      <main className="flex-1">
        <section className="pt-10 pb-12 sm:pt-14 sm:pb-16 text-center">
          <div className="max-w-5xl mx-auto px-5 md:px-8">
            <span className="inline-block font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] bg-[#F3EEFF] px-3.5 py-1.5 rounded-full mb-4">
              2027 BANGALORE RATE COMPARISON
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.035em] leading-[1.03] text-[#160C28] mb-5 font-display">
              Laundry charges in Bangalore:{" "}
              <em className="font-editorial font-normal italic text-[#7C3AED]">
                side by side.
              </em>
            </h1>
            <p className="text-base sm:text-lg text-[#3F4E6B] max-w-2xl mx-auto leading-relaxed mb-7">
              We compared Spinzo against Tumbledry, LaundroKart, Washho, and LaundryMate on per-kg rates, steam ironing, and actual pickup-to-delivery speed.
            </p>
            <BookingCTA
              href="https://spinzo.in/?coupon=SPINZO100"
              planName="Charges Comparison Hero Book"
              className="spinzo-btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm"
            >
              Try SpinZo with Code SPINZO100 →
            </BookingCTA>
          </div>
        </section>

        <section className="pb-16">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="overflow-x-auto spinzo-card rounded-[28px]">
              <table className="w-full text-sm bg-white">
                <thead>
                  <tr className="bg-[#140A26] text-white">
                    <th className="text-left py-4 px-5 font-bold">Service</th>
                    {competitors.map(c => (
                      <th key={c.name} className={`text-center py-4 px-4 font-bold ${c.ours ? 'bg-[#7C3AED]' : ''}`}>
                        <div className="text-sm font-extrabold">{c.name}</div>
                        <span className={`inline-block font-spec text-[10px] font-bold px-2.5 py-0.5 rounded-full mt-1 ${c.color}`}>{c.tag}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E8F0]">
                  {rows.map((row, i) => (
                    <tr key={row.key} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F3]/60'}>
                      <td className="py-3.5 px-5 font-bold text-[#160C28]">{row.label}</td>
                      {competitors.map(c => (
                        <td key={c.name} className={`text-center py-3.5 px-4 ${c.ours ? 'bg-[#F3EEFF] font-extrabold text-[#7C3AED]' : 'text-[#3F4E6B]'}`}>
                          {c[row.key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-10 rounded-[28px] bg-[#140A26] text-white p-7 sm:p-9 shadow-xl">
              <span className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#10E5B2] block mb-2">
                THE BOTTOM LINE
              </span>
              <h2 className="text-2xl font-extrabold text-white mb-3 font-display">
                Lower cost per kilo, 4–12× faster return
              </h2>
              <p className="text-white/85 leading-relaxed text-sm sm:text-base">
                For Wash &amp; Fold, <strong className="text-[#10E5B2]">Spinzo at ₹85/kg</strong> beats per-piece pricing by 40–50%, delivers in 6–12 hours instead of 3–5 days, weighs every bag live at your flat door, and never locks your money into mandatory prepaid wallets.
              </p>
            </div>

            <div className="mt-16">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#160C28] mb-6 font-display">
                Head-to-Head Comparisons
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  { name: 'vs Tumbledry', advantage: '₹85/kg vs ₹25–40/piece', detail: 'Per-kg pricing saves up to 60% on weekly laundry loads.', link: '/compare/spinzo-vs-tumbledry' },
                  { name: 'vs LaundroKart', advantage: '6–12 hrs vs 4–5 days', detail: 'Per-kg pricing plus same-day return with free pickup.', link: '/compare/spinzo-vs-laundrokart' },
                  { name: 'vs Washho', advantage: '₹85/kg vs ₹89/kg', detail: 'Cheaper per kilo AND 12× faster than 72-hour turnaround.', link: '/alternatives/washho' },
                  { name: 'vs LaundryMate', advantage: '₹85/kg vs ₹140/kg', detail: '39% lower per-kg rate with solo-drum washing.', link: '/alternatives/laundrymate' },
                  { name: 'vs BumbleDry', advantage: 'Same-day vs 2–3 days', detail: 'Faster turnaround and transparent doorstep digital weighing.', link: '/alternatives/bumbledry' },
                  { name: 'vs UClean', advantage: '1 Hub · Consistent Quality', detail: 'Single dedicated South Bangalore hub instead of variable franchises.', link: '/alternatives/uclean' },
                ].map((item, i) => (
                  <Link key={i} href={item.link} className="spinzo-card spinzo-card-hover rounded-[24px] p-6 block group">
                    <h3 className="font-extrabold text-[#160C28] font-display text-lg mb-1 group-hover:text-[#7C3AED] transition-colors">{item.name}</h3>
                    <p className="font-spec text-xs font-bold text-[#7C3AED] bg-[#F3EEFF] inline-block px-2.5 py-1 rounded-full mb-3">{item.advantage}</p>
                    <p className="text-[#3F4E6B] text-sm leading-relaxed">{item.detail}</p>
                    <span className="inline-block mt-4 text-xs font-bold text-[#160C28] group-hover:text-[#7C3AED]">Full breakdown →</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-14 p-7 sm:p-9 rounded-[28px] bg-white border border-[#E4E8F0]">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#160C28] mb-2 font-display">
                Compare SpinZo vs Bangalore Laundry Brands
              </h2>
              <p className="text-sm text-[#3F4E6B] mb-6">
                Explore every head-to-head rate breakdown and switching guide across South Bangalore laundry services.
              </p>
              <div className="space-y-5">
                <div>
                  <p className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] mb-2.5">
                    HEAD-TO-HEAD COMPARISONS
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {COMPETITOR_SLUGS.map((slug) => (
                      <Link
                        key={`cmp-${slug}`}
                        href={`/compare/spinzo-vs-${slug}`}
                        className="px-3.5 py-2 rounded-full bg-[#FAF8F3] border border-[#E4E8F0] text-xs sm:text-sm font-semibold text-[#160C28] hover:bg-[#7C3AED] hover:text-white hover:border-[#7C3AED] transition-all"
                      >
                        SpinZo vs {COMPETITORS[slug].name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] mb-2.5">
                    BEST ALTERNATIVES IN BANGALORE
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ALTERNATIVE_SLUGS.map((slug) => (
                      <Link
                        key={`alt-${slug}`}
                        href={`/alternatives/${slug}`}
                        className="px-3.5 py-2 rounded-full bg-[#F3EEFF] text-xs sm:text-sm font-semibold text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white transition-all"
                      >
                        {COMPETITORS[slug].name} Alternative
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FinalCTA />
      <Footer />
    </div>
  );
}
