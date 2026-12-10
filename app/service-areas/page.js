import Link from 'next/link';
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PricingSection } from "@/components/PricingSection";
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
  const nearbyMap = SERVICE_LOCATIONS.map((loc) => ({
    ...loc,
    combinedNearby: loc.nearby.slice(0, 4).join(', '),
  }));

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://spinzonow.com' },
      { '@type': 'ListItem', position: 2, name: 'Service Areas', item: 'https://spinzonow.com/service-areas' }
    ]
  };

  return (
    <div className="flex flex-col min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <Navbar />
      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-900 mb-4 font-display">
            Laundry Service Areas in South Bangalore
          </h1>
          <p className="text-lg text-zinc-600 mb-8 max-w-3xl">
            Spinzo provides fast, premium laundry pickup and delivery across 20 neighborhoods in South Bangalore.
            If you live or work in any of these areas, we&apos;ll pick up your clothes within 30 minutes and deliver them fresh within hours.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {SERVICE_LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="block p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-purple-200 transition-all group"
              >
                <h2 className="text-lg font-bold text-zinc-900 group-hover:text-[#8B5CF6] transition-colors font-display">
                  Laundry Service in {loc.name}
                </h2>
                <p className="text-sm text-zinc-500 mt-1">
                  Free pickup & delivery · {loc.nearby.slice(0, 3).join(', ')}
                </p>
              </Link>
            ))}
          </div>

          {/* Core Express Hubs & Dedicated Service Links */}
          <div className="mb-12 p-8 bg-gradient-to-br from-purple-50/50 to-white rounded-3xl border border-purple-100 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-widest text-[#994BFF] mb-2 block">
              Direct Service Matrix
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 mb-4 font-display">
              Popular Express Services by Neighborhood
            </h2>
            <p className="text-sm text-zinc-600 mb-6 leading-relaxed">
              Explore specialized laundry, steam ironing, and dry cleaning landing pages for our high-speed express hubs across South Bangalore:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICE_LOCATIONS.filter(l => CORE_SERVICE_AREAS.includes(l.slug)).map((loc) => (
                <div key={loc.slug} className="bg-white p-5 rounded-2xl border border-purple-100/80 shadow-sm">
                  <h3 className="font-bold text-zinc-900 font-display text-base mb-3 flex items-center justify-between">
                    <span>{loc.name}</span>
                    <span className="text-[11px] font-semibold text-[#994BFF] bg-purple-50 px-2 py-0.5 rounded-full">
                      {loc.pickupTime || '30-min'}
                    </span>
                  </h3>
                  <div className="space-y-1.5 text-xs">
                    {SERVICES.filter(s => CORE_SERVICE_AREAS.includes(loc.slug) && INTERSECTION_SERVICES.includes(s.slug)).map((s) => (
                      <Link
                        key={s.slug}
                        href={`/locations/${loc.slug}/${s.slug}`}
                        className="block text-zinc-600 hover:text-[#994BFF] hover:translate-x-0.5 transition-all"
                      >
                        {s.name} in {loc.name} &rarr;
                      </Link>
                    ))}
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="block text-[#994BFF] font-semibold pt-1 hover:underline"
                    >
                      View all {loc.name} services &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-purple-50 rounded-3xl p-8 md:p-12 mb-12">
            <h2 className="text-2xl font-bold text-zinc-900 mb-4 font-display">Don&apos;t see your area?</h2>
            <p className="text-zinc-700 mb-6">
              We&apos;re expanding rapidly across Bangalore. If your area isn&apos;t listed,
              download the app and check — we may have just launched near you.
              You can also reach out and we&apos;ll prioritize your neighborhood.
            </p>
            <ServiceAreasCTA />
          </div>

          {/* Pricing */}
          <PricingSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
