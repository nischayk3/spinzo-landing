import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FinalCTA } from "@/components/FinalCTA";
import { BookingCTA } from "@/components/BookingCTA";
import { SERVICES, getServiceBySlug } from "@/lib/services";
import { SERVICE_LOCATIONS, CORE_SERVICE_AREAS, INTERSECTION_SERVICES, hasIntersectionPage } from "@/lib/locations";

// Speed benchmark table — same data as location pages, shared across all service pages.
const SPEED = [
  { rank: 1, name: 'Spinzo', pickup: '30 min', delivery: '6–12 hours', ours: true },
  { rank: 2, name: 'Fab Fresh', pickup: 'Scheduled', delivery: '4–5 hours', note: 'Silk Board only' },
  { rank: 3, name: 'Tumbledry', pickup: 'Scheduled', delivery: '24 hours' },
  { rank: 4, name: 'UClean', pickup: 'Scheduled', delivery: '24–48 hours' },
  { rank: 5, name: 'DhobiLite', pickup: 'Scheduled', delivery: '48 hours' },
  { rank: 6, name: 'BumbleDry', pickup: 'Scheduled', delivery: '2–3 days' },
  { rank: 7, name: 'LaundroKart', pickup: 'Scheduled', delivery: '4–5 days' },
  { rank: 8, name: 'Washho', pickup: 'Scheduled', delivery: '72 hours' },
];

// Per-service SEO content blocks — adds ~150 words of unique copy per page
const SERVICE_CONTENT = {
  'wash-and-fold': {
    seoParagraph: 'Wash & Fold is Spinzo\'s most popular service, and for good reason. It\'s the simplest way to handle everyday laundry — we wash your clothes in bio-degradable detergent, tumble dry them with fabric care, and return them neatly folded. No sorting, no timing, no trip to the laundromat. Just schedule a pickup and we handle the rest within 6-12 hours.',
    faq: [
      { q: 'What is wash and fold laundry service?', a: 'Wash & Fold is exactly what it sounds like: we collect your dirty laundry, wash and dry each batch separately, then fold everything and deliver it back. No ironing — just clean, neatly folded clothes ready to wear or put away. Starting at ₹85/kg with free pickup.' },
      { q: 'How much does wash and fold cost in Bangalore?', a: 'Spinzo offers Wash & Fold at ₹85/kg — one of the most competitive rates in Bangalore for professional laundry with free doorstep pickup and 6-hour delivery.' },
      { q: 'Is wash and fold cheaper than wash and iron?', a: 'Yes. Wash & Fold at ₹85/kg is significantly cheaper than Wash & Iron at ₹140/kg because there\'s no pressing involved. For t-shirts, jeans, gym wear, and towels, Wash & Fold is the right choice.' },
    ],
  },
  'wash-and-iron': {
    seoParagraph: 'Wash & Iron combines thorough machine washing with professional steam pressing — your clothes come back clean, pressed, and ready to wear. This is the service of choice for office-goers who need crisp formals, and for anyone who wants the convenience of outsourcing laundry without the compromise of handling ironing themselves.',
    faq: [
      { q: 'What is wash and iron laundry service?', a: 'Wash & Iron includes both machine washing and professional steam ironing. Your clothes are washed, dried, pressed with a steam iron, and neatly folded or hung. Ideal for office shirts, kurtas, formals, and pants.' },
      { q: 'How much does wash and iron cost in Bangalore?', a: 'Spinzo offers Wash & Iron at ₹140/kg with a minimum 5 kg load. Free 30-minute doorstep pickup included across South Bangalore.' },
    ],
  },
  'steam-ironing': {
    seoParagraph: 'Steam Ironing is the modern alternative to the local istri shop. Our commercial steam presses run at the right temperature for every fabric type — no coal iron shine, no burnt collars, no crushed buttons. We pick up your clothes from your doorstep and return them crisp within 12–24 working hours. Starting at ₹10/piece (min 10 pcs), with free pickup on 20+ pieces.',
    faq: [
      { q: 'What is steam ironing vs regular ironing?', a: 'Steam ironing uses pressurised steam to remove wrinkles without direct contact between the iron plate and fabric. This means no shine marks on dark trousers, no burnt collars, and a crisper finish that lasts longer than dry ironing.' },
      { q: 'How much does steam ironing cost per piece?', a: 'Spinzo charges ₹10 per piece for shirts, t-shirts, trousers and jeans, ₹30 for long kurtis and ethnic wear, and ₹50 for sarees and blazers. Minimum order is 10 pieces, with free pickup on 20+ pieces.' },
    ],
  },
  'dry-cleaning': {
    seoParagraph: 'Most Bangalore residents search for "dry cleaning" when they want spotless office shirts, formal trousers, hoodies, jackets, curtains, or stubborn stains cleaned without damage. At Spinzo, we do not use harsh PERC chemical dry-cleaning solvents — instead, we deliver an RO-softened gentle wet wash, targeted pre-spot stain treatment, and crisp commercial steam press that is 60% cheaper, zero-odor, zero plastic pin-holes, and back at your door in 12–24 hours instead of 4–5 days.',
    faq: [
      { q: 'Does Spinzo use chemical dry-cleaning solvents or gentle wet wash?', a: 'Spinzo specializes in RO-softened gentle wet washing, targeted stain removal, and commercial steam pressing — with zero harsh PERC dry-cleaning chemicals. For everyday office shirts, trousers, cottons, hoodies, denim, and blankets, this is safer, fresher, and 60% cheaper. For heavy bridal Kanjivaram silks or structured wool suits requiring solvent dry cleaning, we honestly recommend a heritage specialty dry cleaner.' },
      { q: 'How much do I save compared to traditional Bangalore dry cleaners?', a: 'Traditional dry cleaners charge ₹120–₹250 per shirt/trouser and take 3–5 days. Spinzo Wash & Iron is ₹140/kg (around ₹28–₹35 per shirt) and Premium Delicate Care is ₹200/kg, with 30-minute doorstep pickup and 12–24 hour delivery.' },
    ],
  },
  'blanket-wash': {
    seoParagraph: 'Blankets and comforters need special handling — they\'re bulky, absorb a lot of water, and can lose their shape in a standard wash cycle. Spinzo uses commercial-grade machines with gentle drum motions designed specifically for heavy bedding. Your blanket comes back clean, deodorised, and fresh without being matted or misshapen.',
    faq: [
      { q: 'How much does blanket washing cost in Bangalore?', a: 'Spinzo charges ₹299 for a single blanket/comforter, ₹399 for double/queen-size. 24-48 hour turnaround with free pickup.' },
      { q: 'Can you wash comforters and quilts?', a: 'Yes. Our commercial machines handle all bedding including comforters, quilts, duvets, and throws. We use gentle wash cycles that protect the filling and fabric.' },
    ],
  },
  'shoe-cleaning': {
    seoParagraph: 'Shoe cleaning is one of those tasks that\'s easy to put off but makes a huge difference to how your footwear looks and lasts. Spinzo cleans sneakers, Crocs, sandals, canvas, and sports shoes — each pair gets cleaned by material type, deodorised, and hand-finished. Free pickup and delivery included.',
    faq: [
      { q: 'How much does shoe cleaning cost in Bangalore?', a: 'Spinzo offers shoe cleaning starting at ₹150 per pair for Crocs, sandals, slippers, and slides, and ₹300 per pair for canvas and sports sneakers. 24–48 hour turnaround with free doorstep pickup.' },
      { q: 'Do you clean all types of shoes?', a: 'Yes — sneakers, canvas shoes, sports shoes, Crocs, sandals, and slides. Each pair is treated based on material type for optimal results.' },
    ],
  },
  'premium-laundry': {
    seoParagraph: 'Premium Laundry is our hand-finished service for the clothes you care about most — crisp whites, linen shirts, office formals, and delicate fabrics that need individual attention. Every garment is processed separately in RO-softened water with specialised products and finished by hand.',
    faq: [
      { q: 'What is premium laundry service?', a: 'Premium Laundry is a hand-finished garment care service that treats each item individually. Unlike standard Wash & Fold, premium care uses RO-softened water, gentle cycles, specialised stain care, and crisp steam finishing for delicates and formalwear.' },
      { q: 'How is premium laundry different from regular washing?', a: 'Premium Care costs ₹200/kg (vs ₹85/kg for Wash & Fold and ₹140/kg for Wash & Iron) because delicate garments get specialised treatment, individual handling, and crisp finishing.' },
    ],
  },
  'express-laundry': {
    seoParagraph: 'Express Same-Day Laundry is our emergency service — when you forgot about the trip tomorrow, or you need that specific shirt for tonight. We guarantee 30-minute pickup and delivery back within 6-8 hours. Priority processing means your order goes to the front of the queue, washed, dried, and delivered the same day.',
    faq: [
      { q: 'What is express laundry service?', a: 'Express same-day laundry is an emergency service with guaranteed 30-minute pickup and 6-hour delivery. Ideal for last-minute trips, unexpected events, or when you simply forgot to do laundry.' },
      { q: 'How much does express laundry cost?', a: 'Express Same-Day Laundry is ₹149/kg. This includes priority 30-minute pickup, express wash cycle, and priority delivery within 6-8 hours.' },
    ],
  },
  'saree-dry-cleaning': {
    seoParagraph: 'Everyday cotton, handloom, linen, mulmul, chiffon, and georgette sarees lose their drape when pressed with heavy roadside charcoal irons or pierced with safety pins. Spinzo uses temperature-calibrated vacuum steam pressing (₹50/piece) and gentle RO-softened water washing for washable sarees — zero scorch marks, zero collar or pallu pinholes, and zero harsh PERC solvent smell. For heirloom bridal Kanjivaram zari silks requiring chemical solvent dry cleaning, we honestly recommend a heritage silk dry cleaner.',
    faq: [
      { q: 'How much does saree steam pressing cost in Bangalore?', a: 'Spinzo charges ₹50 per saree for pressurized commercial steam pressing (part of our Steam Ironing rate card, min 10 mixed pieces). Washable cotton and daily sarees can also be included in Wash & Iron (₹140/kg) or Premium Care (₹200/kg).' },
      { q: 'Do you use chemical dry-cleaning solvents on bridal Kanjivaram silks?', a: 'No. Spinzo is a 100% water-based RO wash and commercial steam-press house — we never gamble with ₹25,000+ bridal zari silks in harsh PERC chemicals. We handle all washable cotton, linen, synthetic, chiffon, and daily sarees, plus pure steam pressing.' },
      { q: 'Why is vacuum steam pressing safer for sarees than a local coal iron?', a: 'Pressurized steam relaxes creases without crushing delicate weaves or leaving glossy heat-shine marks, and we never punch plastic tag pins through saree borders.' },
    ],
  },
  'curtain-cleaning': {
    seoParagraph: 'Curtains trap dust, allergens, and odours that recirculate through your home. Commercial RO-water curtain washing removes what vacuuming leaves behind — deeply embedded grime from months of Bangalore road dust and monsoon humidity. Spinzo handles washable sheer curtains, cotton panels, linen drapes, and blackout curtains, returning each set fresh, steam-smoothed, and ready to rehang.',
    faq: [
      { q: 'Can you wash sheer curtains without damaging them?', a: 'Yes. Sheer curtains run in an isolated low-agitation mesh cycle with <35 PPM RO water, while heavy cotton and blackout drapes get a deep extraction cycle.' },
      { q: 'How much does curtain cleaning cost in Bangalore?', a: 'Spinzo charges from ₹299 per set for standard washable curtains and ₹499 for heavy floor-length blackout drapes. Turnaround is 48–72 working hours with free doorstep pickup.' },
    ],
  },
  'sofa-cleaning': {
    seoParagraph: 'Removable fabric sofa slipcovers, cushion covers, mattress protectors, and heavy living-room throws absorb dust, food spills, and body oils over time. Spinzo deep-washes removable home upholstery covers in isolated commercial drums with targeted stain pre-spotting, <35 PPM RO-softened water, and shrink-safe temperature-controlled drying.',
    faq: [
      { q: 'What types of sofa and upholstery items does Spinzo wash?', a: 'We wash removable zippered fabric sofa covers, cushion covers, heavy throws, and mattress protectors starting from ₹499 per set with 48–72 hour doorstep turnaround.' },
      { q: 'Do you clean fixed non-removable leather sofas on-site?', a: 'No — all Spinzo cleaning takes place inside our Silk Board / BTM 1st Stage garment plant for removable washable covers and home textiles.' },
    ],
  },
  'jacket-dry-cleaning': {
    seoParagraph: 'Bangalore December mornings bring out hoodies, sweatshirts, fleece pullovers, denim jackets, and synthetic puffers that have sat in closets all year. Instead of harsh PERC dry-cleaning chemicals that leave a lingering solvent smell, Spinzo uses low-agitation RO-softened wet washing, collar and cuff stain spotting, and loft-preserving tumble fluffing starting at ₹199 — with free 30-minute doorstep pickup across South Bangalore.',
    faq: [
      { q: 'How much does winter jacket and hoodie cleaning cost in Bangalore?', a: 'Spinzo cleans winter hoodies, sweatshirts, denim jackets, and washable synthetic jackets from ₹199/piece (heavy puffers ₹249/piece) with 24–48 working-hour turnaround.' },
      { q: 'Will washing flatten my synthetic puffer jacket?', a: 'No. We use low-spin loft-safe cycles and controlled low-heat tumble fluffing so synthetic insulation stays evenly distributed without clumping.' },
      { q: 'Do you process genuine leather coats or structured wool blazers?', a: 'No. Spinzo is a zero-PERC water-safe wash and steam-press specialist — we do not solvent-clean genuine leather, suede, or canvas-structured wool suits.' },
    ],
  },
};

const BASE = 'https://spinzonow.com';
const SAME_AS = [
  'https://www.wikidata.org/wiki/Q141685782',
  'https://spinzo.in',
  'https://play.google.com/store/apps/details?id=com.nischayk3.Spinit',
  'https://apps.apple.com/in/app/spinzo-get-laundry-in-hours/id6758751814',
  'https://www.instagram.com/spinzolaundry/',
  'https://www.facebook.com/spinzolaundry/',
  'https://www.linkedin.com/company/spinzoofficial/'
];

const SERVICE_CTR_META = {
  'blanket-wash': {
    title: 'Blanket & Quilt Wash in Bangalore from ₹299 | 6-Hr Express Pickup',
    description: 'Deep RO-water blanket, quilt & comforter wash in Bangalore from ₹299 (Double ₹399). Solo-drum fluff dry & free 30-min pickup. ₹300 off: SPINZO100.',
  },
  'express-laundry': {
    title: '6-Hr Express Same-Day Laundry Bangalore (2027) | 30-Min Pickup',
    description: 'Urgent 6-hour same-day laundry in Bangalore: 30-min pickup, solo-drum RO wash & 6–8 hr return at ₹149/kg. ₹300 off first 3 orders with code SPINZO100.',
  },
  'shoe-cleaning': {
    title: 'Sneaker & Shoe Cleaning Spa Bangalore from ₹150 | 30-Min Pickup',
    description: 'Hand-brushed sneaker & shoe spa in Bangalore: Crocs/sandals ₹150, sneakers/canvas ₹300. Midsole brightening, anti-odor care & free pickup. Code SPINZO100.',
  },
  'steam-ironing': {
    title: 'Steam Ironing Service Near Me in Bangalore: ₹10/Shirt | SpinZo',
    description: 'Commercial vacuum steam ironing (istri) at ₹10/shirt with 30-min doorstep pickup in South Bangalore. Zero coal-iron shine marks. ₹300 off: SPINZO100.',
  },
};

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: 'Service Not Found' };

  const ctrOverride = SERVICE_CTR_META[slug];
  const titleSuffix = service.price ? ` • ${service.price}` : '';
  const longTitle = `${service.name} Bangalore${titleSuffix} | Spinzo`;
  const shortTitle = `${service.shortName} Bangalore${titleSuffix} | Spinzo`;
  const title = ctrOverride?.title || service.metaTitle || (longTitle.length <= 60 ? longTitle : shortTitle);
  const suffix = service.price ? ` ${service.price} — free 30-min pickup.` : ' Free 30-min pickup.';
  const maxDescLen = 155 - suffix.length;
  const fallbackDescription = service.description.length <= maxDescLen
    ? service.description + suffix
    : service.description.slice(0, maxDescLen).replace(/\s+\S*$/, '') + suffix;
  const description = ctrOverride?.description || fallbackDescription;

  return {
    title,
    description,
    alternates: { canonical: `${BASE}/services/${slug}` },
    keywords: service.keywords,
    openGraph: {
      title: ctrOverride?.title || `${service.name} Bangalore | Spinzo`,
      description,
      url: `${BASE}/services/${slug}`,
      siteName: 'Spinzo',
      locale: 'en_IN',
      type: 'website',
      images: [{ url: service.image.startsWith('http') ? service.image : `${BASE}${service.image}`, width: 800, height: 600, alt: `${service.name} service Bangalore` }],
    },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${service.name} Service`,
    serviceType: service.name,
    description: service.description,
    url: `${BASE}/services/${slug}`,
    provider: {
      '@type': 'LocalBusiness',
      name: 'Spinzo Laundry',
      alternateName: ['Spinzo', 'SpinZo', 'Spinzone Laundry'],
      url: BASE,
      telephone: '+917676878832',
      sameAs: SAME_AS,
    },
    areaServed: SERVICE_LOCATIONS.map((l) => ({ '@type': 'Place', name: l.name, containedInPlace: { '@type': 'City', name: 'Bangalore' } })),
    offers: {
      '@type': 'Offer',
      price: service.priceValue,
      priceCurrency: 'INR',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        unitText: service.priceUnit,
      },
    },
    hoursAvailable: 'Mo-Su 08:00-22:00',
  };

  const seoContent = SERVICE_CONTENT[slug];
  const faqLd = seoContent ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: seoContent.faq.map(f => ({
      '@type': 'Question', name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    })),
  } : null;

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: service.name, item: `${BASE}/services/${slug}` },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F3] text-[#160C28]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}

      <Navbar />
      <main className="flex-1">
        {/* Sunlit 2-Column Editorial Hero */}
        <section className="pt-8 pb-14 md:pt-12 md:pb-20">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] bg-[#F3EEFF] px-3.5 py-1.5 rounded-full mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10E5B2]" />
                  SPINZO GARMENT CARE · SOUTH BENGALURU
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.035em] leading-[1.03] text-[#160C28] mb-4 font-display">
                  {service.h1 || `${service.name} in Bangalore`}
                </h1>
                <p className="text-lg text-[#160C28] font-semibold leading-relaxed mb-3">{service.tagline}</p>
                <p className="text-[15px] text-[#3F4E6B] leading-[1.65] mb-6 max-w-2xl">{service.description}</p>

                <div className="flex flex-wrap gap-2.5 mb-7">
                  <span className="font-spec text-base font-extrabold text-white bg-[#7C3AED] px-4 py-2 rounded-full shadow-sm">{service.price}</span>
                  <span className="inline-flex items-center font-spec text-xs font-bold text-[#160C28] bg-white px-4 py-2 rounded-full border border-[#E4E8F0]">
                    TURNAROUND: {service.turnaround.toUpperCase()}
                  </span>
                  <span className="inline-flex items-center font-spec text-xs font-bold text-[#064E3B] bg-[#D1FAE5] px-4 py-2 rounded-full">
                    FREE 30-MIN PICKUP
                  </span>
                </div>

                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 font-spec text-[11px] font-bold text-[#7C3AED] bg-[#F3EEFF] px-3.5 py-1.5 rounded-full">
                    ₹300 OFF FIRST 3 ORDERS · CODE SPINZO100
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <BookingCTA
                      href={`https://spinzo.in/?service=${slug}&coupon=SPINZO100`}
                      planName={`Service Web - ${service.name}`}
                      extra={{ service: slug }}
                      className="spinzo-btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
                    >
                      Schedule Pickup on Web →
                    </BookingCTA>
                    <BookingCTA
                      href="https://spinzonow.onelink.me/SVxb/89uz4xf3"
                      isAppLink
                      planName={`Service App - ${service.name}`}
                      overrideParams={{ af_adset: slug, deep_link_value: "SPINZO100" }}
                      extra={{ service: slug }}
                      className="store-download-btn inline-flex items-center gap-2 bg-white text-[#160C28] border border-[#E4E8F0] hover:border-[#7C3AED] hover:text-[#7C3AED] rounded-full px-6 py-3.5 text-sm font-bold shadow-xs transition-all"
                    >
                      Get SpinZo App
                    </BookingCTA>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-[32px] p-3 bg-white shadow-[0_24px_56px_-14px_rgba(20,10,38,0.18),0_0_0_1px_rgba(124,58,237,0.08)]">
                  <div className="relative aspect-[4/3.6] rounded-[24px] overflow-hidden bg-[#F3EEFF]">
                    <Image
                      src={service.image}
                      alt={`${service.name} in Bangalore by SpinZo`}
                      fill
                      preload={true}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Honest Dry-Clean Alternative Comparison (only on /services/dry-cleaning) */}
        {slug === 'dry-cleaning' && (
          <section className="py-14 bg-[#F3EEFF] border-y border-[#160C28]/6">
            <div className="max-w-5xl mx-auto px-5 md:px-8">
              <div className="text-center mb-8">
                <span className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] bg-white px-3.5 py-1 rounded-full mb-3 inline-block">
                  100% HONEST GARMENT GUIDE
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#160C28] font-display">
                  Gentle Wet Wash &amp; Steam Press vs. Solvent Dry Cleaning
                </h2>
                <p className="text-sm text-[#3F4E6B] mt-2 max-w-2xl mx-auto">
                  We don&apos;t gamble with bridal silks in harsh chemicals — and we don&apos;t make you wait 5 days or pay ₹200/shirt for everyday office wear.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="spinzo-card rounded-[26px] p-6 border-2 border-[#10E5B2]/50">
                  <h3 className="font-extrabold text-[#064E3B] text-lg font-display mb-3">
                    What SpinZo Cleans Better &amp; 60% Cheaper
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#3F4E6B]">
                    <li>• Office shirts, chinos, formal trousers &amp; linen wear</li>
                    <li>• Everyday cotton dresses, kurtas &amp; athleisure</li>
                    <li>• Hoodies, denim, washable jackets &amp; sweaters</li>
                    <li>• Blankets, comforters, quilts, bedsheets &amp; curtains</li>
                    <li>• Coffee, tea, food oil &amp; collar-sweat stain pre-treatment</li>
                    <li className="pt-2 font-bold text-[#059669]">Delivered in 6–24 hrs · Zero PERC odor · Ready to wear</li>
                  </ul>
                </div>
                <div className="spinzo-card rounded-[26px] p-6">
                  <h3 className="font-extrabold text-[#160C28] text-lg font-display mb-3">
                    What Needs Solvent Dry Cleaning (We Don&apos;t Do These)
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#3F4E6B]">
                    <li>• Heavy Kanjivaram, Banarasi &amp; pure zari silk sarees</li>
                    <li>• Bridal lehengas, heavy embroidery &amp; sherwanis</li>
                    <li>• Structured wool blazers, tuxedos &amp; tailored 3-piece suits</li>
                    <li>• Genuine leather, suede, fur &amp; velvet coats</li>
                    <li className="pt-2 text-xs text-[#64748B]">
                      For these occasional heritage pieces, we recommend a dedicated specialty solvent dry cleaner. For the other 90% of your wardrobe, SpinZo saves you time and money every week.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* What's included */}
        <section className="py-16 bg-white border-t border-[#E4E8F0]">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <h2 className="text-3xl font-extrabold text-[#160C28] mb-6 font-display">What&apos;s included</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {service.includes.map((inc) => (
                <div key={inc} className="flex items-center gap-3 bg-[#F3EEFF] rounded-2xl px-4 py-3.5 text-sm font-semibold text-[#160C28]">
                  <span className="w-2 h-2 rounded-full bg-[#7C3AED] shrink-0" /> {inc}
                </div>
              ))}
            </div>

            <h2 className="text-2xl font-extrabold text-[#160C28] mt-12 mb-5 font-display">Ideal for</h2>
            <div className="flex flex-wrap gap-2">
              {service.bestFor.map((b) => (
                <span key={b} className="text-sm font-semibold bg-[#FAF8F3] px-4 py-2 rounded-full border border-[#E4E8F0] text-[#160C28]">{b}</span>
              ))}
            </div>
          </div>
        </section>

        {/* SEO Content Block */}
        {seoContent && (
          <section className="py-14 bg-[#FAF8F3] border-t border-[#E4E8F0]">
            <div className="max-w-4xl mx-auto px-5 md:px-8 text-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#160C28] mb-4 font-display">
                Why Choose SpinZo for {service.name} in Bangalore
              </h2>
              <p className="text-[#3F4E6B] leading-relaxed max-w-3xl mx-auto text-[15px]">
                {seoContent.seoParagraph}
              </p>
              <div className="mt-6">
                <Link href="/pricing" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7C3AED] hover:underline">
                  View Full Rate Card ({service.price} · Free Pickup) →
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Speed Comparison Table */}
        <section className="py-16 bg-[#F3EEFF] border-y border-[#160C28]/6">
          <div className="max-w-5xl mx-auto px-5 md:px-8 text-center">
            <span className="inline-block font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] bg-white px-3.5 py-1 rounded-full mb-3">
              SPEED BENCHMARK
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#160C28] mb-2 font-display">
              How Bangalore Laundry Services Compare
            </h2>
            <p className="text-[#3F4E6B] text-sm mb-8 max-w-xl mx-auto">
              Pickup-to-delivery turnaround for {service.shortName.toLowerCase()}.
            </p>
            <div className="overflow-x-auto spinzo-card rounded-[24px] max-w-2xl mx-auto">
              <table className="w-full text-sm bg-white">
                <thead>
                  <tr className="bg-[#140A26] text-white">
                    <th className="py-3.5 px-4 text-left font-bold text-xs uppercase tracking-wider">Rank</th>
                    <th className="py-3.5 px-4 text-left font-bold text-xs uppercase tracking-wider">Service</th>
                    <th className="py-3.5 px-4 text-left font-bold text-xs uppercase tracking-wider">Pickup</th>
                    <th className="py-3.5 px-4 text-left font-bold text-xs uppercase tracking-wider">Delivery</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E8F0]">
                  {SPEED.map((s) => (
                    <tr
                      key={s.name}
                      className={s.ours ? 'bg-[#F3EEFF] font-bold' : ''}
                    >
                      <td className="py-3 px-4 text-[#64748B] text-xs text-left">
                        {s.ours ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#7C3AED] text-white text-xs font-bold">{s.rank}</span>
                        ) : (s.rank)}
                      </td>
                      <td className="py-3 px-4 text-left">
                        <span className={s.ours ? 'text-[#7C3AED] font-extrabold' : 'text-[#160C28]'}>{s.name}</span>
                        {s.note && <span className="text-xs text-[#64748B] ml-1">({s.note})</span>}
                      </td>
                      <td className="py-3 px-4 text-[#3F4E6B] text-left">{s.pickup}</td>
                      <td className="py-3 px-4 text-left">
                        <span className={`font-bold ${s.ours ? 'text-[#059669]' : 'text-[#3F4E6B]'}`}>{s.delivery}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Service areas */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <h2 className="text-3xl font-extrabold text-[#160C28] mb-2 text-center font-display">
              {service.name} Near You
            </h2>
            <p className="text-[#3F4E6B] text-center mb-10 max-w-2xl mx-auto text-sm sm:text-base">
              Select your South Bangalore neighborhood for local pickup times and doorstep delivery.
            </p>

            <div className="max-w-5xl mx-auto space-y-8">
              <div>
                <p className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] text-center mb-4">
                  DEDICATED {service.shortName.toUpperCase()} EXPRESS HUBS (30-MIN PICKUP)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {SERVICE_LOCATIONS.filter(l => CORE_SERVICE_AREAS.includes(l.slug)).map((l) => {
                    const isIntersection = hasIntersectionPage(l.slug, service.slug);
                    const href = isIntersection ? `/locations/${l.slug}/${service.slug}` : `/locations/${l.slug}`;
                    return (
                      <Link
                        key={l.slug}
                        href={href}
                        className="group p-4 rounded-2xl bg-[#FAF8F3] border border-[#E4E8F0] hover:border-[#7C3AED] hover:bg-[#F3EEFF]/60 transition-all text-left block"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-spec text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7C3AED]">
                            {l.pickupTime || '30 mins'} pickup · {l.pincode}
                          </span>
                          <span className="text-xs font-bold text-[#7C3AED] group-hover:translate-x-0.5 transition-transform">→</span>
                        </div>
                        <h3 className="font-bold text-[#160C28] group-hover:text-[#7C3AED] transition-colors font-display text-sm sm:text-base">
                          {service.shortName} in {l.name}
                        </h3>
                        <p className="text-xs text-[#64748B] mt-1 line-clamp-1">
                          Near {(l.landmarks || []).slice(0, 2).join(', ')}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#64748B] text-center mb-3">
                  ALSO SERVING THESE SOUTH BANGALORE NEIGHBORHOODS
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {SERVICE_LOCATIONS.filter(l => !CORE_SERVICE_AREAS.includes(l.slug)).map((l) => (
                    <Link
                      key={l.slug}
                      href={`/locations/${l.slug}`}
                      className="px-3.5 py-1.5 rounded-full bg-[#FAF8F3] border border-[#E4E8F0] text-xs font-semibold text-[#3F4E6B] hover:text-[#7C3AED] hover:border-[#7C3AED] transition-all"
                    >
                      {l.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Visible FAQs matching FAQPage JSON-LD */}
        {seoContent?.faq?.length > 0 && (
          <section className="py-16 bg-[#FAF8F3] border-t border-[#E4E8F0]">
            <div className="max-w-3xl mx-auto px-5 md:px-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#160C28] mb-8 text-center font-display">
                {service.shortName} FAQs
              </h2>
              <div className="space-y-4">
                {seoContent.faq.map((item) => (
                  <div key={item.q} className="spinzo-card rounded-[22px] p-6">
                    <h3 className="text-base font-bold text-[#160C28] font-display mb-2">{item.q}</h3>
                    <p className="text-sm text-[#3F4E6B] leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Other services */}
        <section className="py-14 bg-white border-t border-[#E4E8F0]">
          <div className="max-w-7xl mx-auto px-5 md:px-8 text-center">
            <h2 className="text-2xl font-extrabold text-[#160C28] mb-6 font-display">Explore our other services</h2>
            <div className="flex flex-wrap justify-center gap-2.5">
              {SERVICES.filter((s) => s.slug !== service.slug).map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="px-4 py-2 bg-[#FAF8F3] rounded-full border border-[#E4E8F0] text-[#160C28] hover:bg-[#7C3AED] hover:text-white hover:border-[#7C3AED] transition-all text-xs sm:text-sm font-bold"
                >
                  {s.shortName} ({s.price})
                </Link>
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
