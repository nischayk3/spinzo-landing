import { SERVICES } from "@/lib/services";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FinalCTA } from "@/components/FinalCTA";
import { BookingCTA } from "@/components/BookingCTA";

export const metadata = {
  title: 'All Laundry Services in Bangalore | Spinzo',
  description: 'Spinzo offers solo-drum laundry, vacuum steam ironing, and gentle stain care across South Bangalore: Wash & Fold ₹85/kg, Steam Ironing ₹10/pc. 30-min free pickup.',
  alternates: { canonical: 'https://spinzonow.com/services' },
  openGraph: {
    title: 'All Laundry Services in Bangalore | Spinzo',
    description: 'Complete laundry services with 30-minute free pickup across 20 South Bangalore neighborhoods. Full rate card, turnarounds, and coverage areas.',
    url: 'https://spinzonow.com/services',
    siteName: 'Spinzo',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function ServicesHubPage() {
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://spinzonow.com' },
      { '@type': 'ListItem', position: 2, name: 'All Services', item: 'https://spinzonow.com/services' },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F3] text-[#08142C]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <Navbar />
      <main className="flex-1">
        <section className="pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDF5FF] text-[#0F52FF] font-spec text-[11px] font-bold uppercase tracking-[0.08em] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#10E5B2]" />
              12 SPECIALIZED GARMENT CARE SERVICES
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.035em] leading-[1.02] text-[#08142C] mb-5 font-display max-w-3xl">
              Every fabric, handled with{" "}
              <em className="font-editorial font-normal italic text-[#0F52FF]">
                zero
              </em>{" "}
              shortcuts.
            </h1>
            <p className="text-base sm:text-lg text-[#3F4E6B] leading-[1.65] max-w-2xl mb-6">
              Free 30-minute doorstep pickup across 20 South Bangalore neighborhoods. Live digital weighing at your door, solo-drum washing, and commercial steam finishing.
            </p>
            <div className="mb-6">
              <BookingCTA
                href="https://spinzo.in/?coupon=SPINZO300"
                planName="Services Hub Hero Schedule Pickup"
                className="spinzo-btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm"
              >
                Schedule 30-Min Pickup (Code: SPINZO300) →
              </BookingCTA>
            </div>
            <div className="flex flex-wrap gap-2">
              {SERVICES.slice(0, 6).map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="text-xs sm:text-sm bg-white px-4 py-2 rounded-full shadow-xs border border-[#E4E8F0] font-bold text-[#08142C] hover:bg-[#0F52FF] hover:text-white hover:border-[#0F52FF] transition-colors"
                >
                  {s.shortName} · {s.price}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-16">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group spinzo-card spinzo-card-hover rounded-[28px] p-2.5 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] rounded-[20px] overflow-hidden bg-[#EDF5FF] mb-4">
                      <Image
                        src={s.image}
                        alt={s.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                        <span className="font-spec text-[10.5px] font-bold uppercase tracking-[0.06em] px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-md text-[#08142C]">
                          {s.turnaround || 'Express'}
                        </span>
                        <span className="font-spec text-xs font-extrabold px-3 py-1 rounded-full bg-[#0F52FF] text-white shadow-sm">
                          {s.price}
                        </span>
                      </div>
                    </div>

                    <div className="px-3.5 pb-4">
                      <h2 className="font-extrabold text-xl text-[#08142C] group-hover:text-[#0F52FF] transition-colors mb-2 font-display">
                        {s.name}
                      </h2>
                      <p className="text-[#3F4E6B] text-sm leading-relaxed mb-4">{s.tagline}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {s.includes.slice(0, 2).map((inc) => (
                          <span key={inc} className="text-[11.5px] bg-[#EDF5FF] text-[#0F52FF] font-semibold px-2.5 py-1 rounded-full">
                            {inc}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="px-3.5 py-3 border-t border-[#E4E8F0] flex items-center justify-between text-xs font-bold text-[#08142C] group-hover:text-[#0F52FF]">
                    <span>Explore {s.shortName}</span>
                    <span>→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-[#EDF5FF] border-t border-[#08142C]/6">
          <div className="max-w-5xl mx-auto px-5 md:px-8">
            <div className="text-center mb-10">
              <span className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#0F52FF] bg-white px-3.5 py-1 rounded-full mb-3 inline-block">
                RATE OVERVIEW
              </span>
              <h2 className="text-3xl font-extrabold text-[#08142C] mb-2 font-display">
                Full Service Rate Card
              </h2>
              <p className="text-[#3F4E6B] text-sm sm:text-base max-w-xl mx-auto">
                All prices include free 30-minute doorstep pickup and delivery across South Bangalore.
              </p>
            </div>

            <div className="overflow-x-auto spinzo-card rounded-[26px]">
              <table className="w-full text-sm bg-white">
                <thead>
                  <tr className="bg-[#07142E] text-white">
                    <th className="py-4 px-5 text-left font-bold">Service</th>
                    <th className="py-4 px-5 text-left font-bold">Price</th>
                    <th className="py-4 px-5 text-left font-bold">Turnaround</th>
                    <th className="py-4 px-5 text-left font-bold">Ideal For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E8F0]">
                  {SERVICES.map((s) => (
                    <tr key={s.slug} className="hover:bg-[#EDF5FF]/40 transition-colors">
                      <td className="py-3.5 px-5 font-bold text-[#08142C]">
                        <Link href={`/services/${s.slug}`} className="hover:text-[#0F52FF]">{s.name}</Link>
                      </td>
                      <td className="py-3.5 px-5 font-spec text-[#0F52FF] font-extrabold">{s.price}</td>
                      <td className="py-3.5 px-5 text-[#3F4E6B]">{s.turnaround || 'Express'}</td>
                      <td className="py-3.5 px-5 text-[#64748B]">{s.bestFor.slice(0, 3).join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="text-center mt-8">
              <Link href="/pricing" className="spinzo-btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold">
                Open Interactive Cost Calculator &amp; Rate Card →
              </Link>
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
