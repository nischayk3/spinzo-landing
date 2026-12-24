import Link from 'next/link';
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PricingSection } from "@/components/PricingSection";
import { FinalCTA } from "@/components/FinalCTA";
import { ServiceAreasCTA } from "@/components/ServiceAreasCTA";
import { SERVICE_LOCATIONS, CORE_SERVICE_AREAS, INTERSECTION_SERVICES } from "@/lib/locations";
import { SERVICES } from "@/lib/services";

export const metadata = {
  title: 'Laundry Service Areas in South Bangalore | Spinzo',
  description: 'Spinzo laundry pickup and delivery across 20 South Bangalore areas: Koramangala, HSR, BTM, Jayanagar, JP Nagar, Bellandur. 30-min pickup, 6–8 hr Express & 12–24 working hr Standard.',
  alternates: {
    canonical: 'https://spinzonow.com/service-areas',
  },
  openGraph: {
    title: 'Laundry Service Areas in South Bangalore | Spinzo',
    description: 'Spinzo serves 20 neighborhoods across South Bangalore with 30-minute pickup, 6–8 hr Express, and 12–24 working hr Standard delivery.',
    url: 'https://spinzonow.com/service-areas',
    siteName: 'Spinzo',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://spinzonow.com/SpinZo.png',
        width: 512,
        height: 512,
        alt: 'Spinzo Laundry Service Areas Bangalore',
      },
    ],
  },
};

export default function ServiceAreasPage() {
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://spinzonow.com' },
      { '@type': 'ListItem', position: 2, name: 'Service Areas', item: 'https://spinzonow.com/service-areas' }
    ]
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F3] text-[#160C28]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <Navbar />

      <main className="flex-1">
        {/* Sunlit Hero Header */}
        <section className="pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3EEFF] text-[#7C3AED] font-spec text-[11px] font-bold uppercase tracking-[0.08em] mb-4">
                <span className="w-2 h-2 rounded-full bg-[#10E5B2]" />
                20 SOUTH BENGALURU ZONES · SILK BOARD HUB
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.035em] leading-[1.02] text-[#160C28] mb-5 font-display">
                Doorstep laundry across{" "}
                <em className="font-editorial font-normal italic text-[#7C3AED]">
                  20 neighborhoods.
                </em>
              </h1>
              <p className="text-base sm:text-lg text-[#3F4E6B] leading-[1.65] mb-7 max-w-2xl">
                Dispatched directly from our BTM 1st Stage / Silk Board hub. Book a 30-minute doorstep pickup and get freshly washed, steam-pressed clothes back in hours — zero mixed drums, zero wallet lock-in.
              </p>
              <ServiceAreasCTA />
            </div>
          </div>
        </section>

        {/* All 20 Neighborhood Directory Grid */}
        <section className="pb-16">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] mb-1.5">
                  ACTIVE RIDER ROUTES
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#160C28] font-display">
                  All 20 South Bangalore Service Areas
                </h2>
              </div>
              <span className="font-spec text-xs font-bold text-[#059669] bg-[#D1FAE5] px-3.5 py-1.5 rounded-full">
                OPEN DAILY · 08:00 – 22:00
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {SERVICE_LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="spinzo-card spinzo-card-hover rounded-[22px] p-5 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-spec text-[10.5px] font-bold text-[#7C3AED] bg-[#F3EEFF] px-2.5 py-0.5 rounded-full">
                        {loc.pincode}
                      </span>
                      <span className="font-spec text-[10.5px] font-bold text-[#059669]">
                        {loc.pickupTime || '30-min'}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#160C28] group-hover:text-[#7C3AED] transition-colors font-display mb-1.5">
                      {loc.name}
                    </h3>
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      {loc.nearby.slice(0, 3).join(' · ')}
                    </p>
                  </div>
                  <div className="pt-3.5 mt-4 border-t border-[#E4E8F0] flex items-center justify-between text-xs font-bold text-[#160C28] group-hover:text-[#7C3AED]">
                    <span>View local route</span>
                    <span>→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Core Express Hubs & Dedicated Service Links */}
        <section className="py-16 bg-[#F3EEFF] border-y border-[#160C28]/6">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="max-w-2xl mb-10">
              <span className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] mb-2 block">
                DIRECT SERVICE MATRIX
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#160C28] mb-3 font-display">
                Express Hubs by{" "}
                <em className="font-editorial font-normal italic text-[#7C3AED]">
                  Neighborhood
                </em>
              </h2>
              <p className="text-sm sm:text-base text-[#3F4E6B] leading-relaxed">
                Jump straight to Wash &amp; Fold, Steam Ironing, Blanket Wash, or Gentle Wet-Wash in our highest-speed dispatch zones:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICE_LOCATIONS.filter(l => CORE_SERVICE_AREAS.includes(l.slug)).map((loc) => (
                <div key={loc.slug} className="spinzo-card rounded-[26px] p-6">
                  <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-[#E4E8F0]">
                    <h3 className="font-extrabold text-[#160C28] font-display text-lg">
                      {loc.name}
                    </h3>
                    <span className="font-spec text-[11px] font-bold text-[#7C3AED] bg-[#F3EEFF] px-2.5 py-1 rounded-full">
                      {loc.pickupTime || '30-min'}
                    </span>
                  </div>
                  <div className="space-y-2 text-[13.5px]">
                    {SERVICES.filter(s => CORE_SERVICE_AREAS.includes(loc.slug) && INTERSECTION_SERVICES.includes(s.slug)).map((s) => (
                      <Link
                        key={s.slug}
                        href={`/locations/${loc.slug}/${s.slug}`}
                        className="flex items-center justify-between text-[#3F4E6B] hover:text-[#7C3AED] font-medium transition-colors py-0.5"
                      >
                        <span>{s.shortName || s.name} in {loc.name}</span>
                        <span className="text-xs opacity-60">→</span>
                      </Link>
                    ))}
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="inline-flex items-center gap-1 text-[#7C3AED] font-bold pt-2 text-xs hover:underline"
                    >
                      View all {loc.name} services →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Full-Width Pricing Section (No longer trapped in narrow max-w-4xl!) */}
        <PricingSection />

        {/* Expansion Request Banner */}
        <section className="py-10 px-5 md:px-8">
          <div className="max-w-7xl mx-auto rounded-[32px] bg-white p-8 sm:p-12 shadow-[0_16px_40px_-12px_rgba(20,10,38,0.10),0_0_0_1px_rgba(124,58,237,0.08)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] mb-2 block">
                EXPANDING FAST ACROSS BENGALURU
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#160C28] mb-2 font-display">
                Don&apos;t see your apartment or pin code?
              </h2>
              <p className="text-sm sm:text-base text-[#3F4E6B] leading-relaxed">
                Check your pin code directly in the SpinZo app or web booking flow — we open new South Bangalore streets every month.
              </p>
            </div>
            <div className="shrink-0">
              <ServiceAreasCTA />
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
