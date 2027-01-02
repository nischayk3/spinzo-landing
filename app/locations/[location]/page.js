import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from "@/components/Navbar";
import { Services } from "@/components/Services";
import { HowItWorks } from "@/components/HowItWorks";
import { OurProcess } from "@/components/OurProcess";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { LocationHeroCTA } from "@/components/LocationHeroCTA";
import { LaundryCalculator } from "@/components/LaundryCalculator";
import {
  SERVICE_LOCATIONS,
  hasIntersectionPage,
  getLocationBySlug,
} from "@/lib/locations";
import { SERVICES } from "@/lib/services";

// Speed benchmark table driven by data — used on every location + service page.
// Turnaround times verified against competitor public listings (Oct 2026).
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

const locationSpecificContent = {
  'jayanagar': {
    subtitle: 'Jayanagar is one of Bangalore\'s oldest and most well-planned family neighborhoods. Spinzo brings RO-softened water wash, crisp commercial steam ironing, and 30-minute doorstep pickup across 3rd Block, 4th Block, 7th Block, and Dollars Colony — with zero wallet lock-ins and direct phone and app support.',
    highlights: ['Dedicated 1-order = 1-drum family wash (zero mixing with strangers\' clothes)', 'Crisp commercial steam ironing for cottons, formals & kurtas without coal-iron shine marks', 'Covers Jayanagar 1st–9th Block, Ashoka Pillar, JSS Circle & Dollars Colony (8 AM – 10 PM)'],
    nearbyDesc: 'serving Jayanagar 3rd, 4th & 7th Block, KR Garden, Ashoka Pillar, and Dollars Colony',
  },
  'jp-nagar': {
    subtitle: 'JP Nagar\'s gated apartments and independent homes across Phases 1 through 7 count on Spinzo for reliable weekly Wash & Iron, blanket deep-cleans, and 30-minute doorstep pickup — backed by live digital weighing and flexible Spinzo Pass plans with vacation pause.',
    highlights: ['Weekly & bi-weekly family loads with RO-softened water that keeps whites bright', 'Gated-community friendly doorstep & MyGate-coordinated pickups across Phases 1–7', 'Covers Brigade Millennium, Puttenahalli, Ranga Shankara, Central Mall & 6th–7th Phase'],
    nearbyDesc: 'serving all phases of JP Nagar (1st through 7th Phase), Puttenahalli & Brigade Millennium',
  },
  'btm-layout': {
    subtitle: 'BTM Layout (1st & 2nd Stage) is right next to our Silk Board dark store — giving PG residents, students, and IT professionals our fastest 25-minute pickup, 6–12 hour delivery, and zero shared-washer hygiene hassles.',
    highlights: ['Skip broken or queued PG washing machines across BTM 1st & 2nd Stage, Mico Layout & Tavarekere', '6–8 hour Express delivery + late evening pickup slots up to 10 PM', 'Live digital weighing at your gate with zero hidden charges or forced prepaid wallets'],
    nearbyDesc: 'serving BTM 1st & 2nd Stage, Mico Layout, Udupi Garden, BTM Lake & Tavarekere',
  },
  'koramangala': {
    subtitle: 'Koramangala\'s startup teams, tech professionals, and coliving residents rely on Spinzo for 24-minute pickup, 6–12 hour turnaround, zero plastic tag pin-holes in shirt collars, and late-evening delivery slots up to 10 PM.',
    highlights: ['Zero plastic tag pins punched into collars + 1-order = 1-drum individual wash', 'Same-day 6–8 hour Express Wash & Fold + ₹10/pc crisp Steam Ironing', 'Covers Koramangala Blocks 1–8, NGV, Sony World, 80 Ft Road & Jakkasandra'],
    nearbyDesc: 'serving all 8 blocks of Koramangala, NGV, Jakkasandra, KHB Colony, and 80 Ft Road',
  },
  'hsr-layout': {
    subtitle: 'HSR Layout Sectors 1–7 are packed with busy startup professionals and families who can\'t wait 3 days for laundry. Spinzo delivers 27-minute pickup, RO-softened water wash (fighting borewell hardness), and crisp ₹10/pc steam press across every sector.',
    highlights: ['RO-softened water wash protects office whites from HSR borewell/hard-water yellowing', 'Morning (before 9 AM) & late-evening (up to 10 PM) pickup loops across 27th Main & Sectors 1–7', 'Covers Agara, Parangi Palya, BDA Complex, NIFT, Sobha Daffodil & coliving hubs'],
    nearbyDesc: 'serving HSR Layout Sectors 1–7, 27th Main, Agara, SS Colony & Hosapalya',
  },
  'silk-board': {
    subtitle: 'Silk Board is the transport heartbeat of South Bangalore — and our fastest pickup zone. Our dark store is located right here on Outer Ring Road (BTM 1st Stage), reaching most addresses in 18 minutes.',
    highlights: ['Our South Bangalore dark store is right at Silk Board / BTM 1st Stage (18-min avg pickup)', 'Zero 3-day centralized plant delays — washed, dried, and delivered in 6–12 hours', 'Direct service lanes bypassing Silk Board junction traffic'],
    nearbyDesc: 'serving Central Silk Board Colony, BTM 1st & 2nd Stage, Madiwala & HSR Sector 6',
  },
  'kudlu': {
    subtitle: 'Kudlu, Kudlu Gate, and Haralur gated communities deal with severe tanker & borewell hard water that stiffens cottons and turns whites grey. Spinzo brings RO-softened commercial laundry, crisp steam ironing, and 26-minute MyGate-friendly pickup right to your society.',
    highlights: ['RO-softened water wash eliminates tanker/borewell hard-water stiffness & fabric greying', 'Serving Sattva/Salarpuria, SNN Estates, Puravankara, Assetz & Sun City gated societies', 'Convenient for Namma Metro Yellow Line (Kudlu Gate) & Electronic City/ORR commuters'],
    nearbyDesc: 'serving Kudlu Main Road, Kudlu Gate, HSR Extension, Singasandra, Haralur & Hosa Road',
  },
  'bommanahalli': {
    subtitle: 'Bommanahalli, Hongasandra, and Garvebhavipalya sit right along the Hosur Road Yellow Line corridor — where 550–850 PPM borewell water and heavy commute traffic make weekly laundry a chore. SpinZo dispatches from our nearby Silk Board hub in ~28 minutes with RO-softened solo-drum washing, crisp ₹10/pc steam ironing, and 6–8 hr Express turnaround.',
    highlights: ['<35 PPM RO-softened wash eliminates Bommanahalli & Hongasandra borewell white mineral marks', 'MyGate & NoBrokerHood pickups at Salarpuria Greenage, SNN Raj Serenity, ND Passion & local PGs', 'Same-day 6–8 hr Express cutoff at 3:00 PM; peak-buffered routing around Hosur Road rush'],
    nearbyDesc: 'serving Bommanahalli Metro, Hongasandra, Mangammanapalya, Garvebhavipalya & Chowdeshwari Layout',
  },
  'wilson-garden': {
    subtitle: 'Wilson Garden is a well-established neighborhood in South Bangalore known for its leafy streets and tight-knit community. Spinzo provides reliable laundry service to every home here.',
    highlights: ['Mature residential area with long-standing communities', 'Close to Lakkasandra, Shanti Nagar, and Jayanagar', 'Convenient central South Bangalore location'],
    nearbyDesc: 'serving Wilson Garden 1st & 2nd Stage, Lakkasandra, Saidulu Layout, and surroundings',
  },
  'shanti-nagar': {
    subtitle: 'Shanti Nagar — spanning KH Road (Double Road), Lakshmi Road, Langford Gardens, and the BMTC TTMC hub — is packed with corporate commuters and heritage family homes. SpinZo delivers 30-minute doorstep pickup, <35 PPM RO-water washing, and crisp vacuum-table steam ironing that keeps dark office trousers free of coal-iron shine.',
    highlights: ['Pressurized vacuum steam ironing (₹10/shirt) for KH Road, Richmond Circle & Langford Town commuters', 'RO-softened solo-drum wash protects whites from older overhead tank & summer borewell TDS spikes', 'Same-day 6–8 hr Express cutoff at 2:30 PM with doorstep pickups from 8:00 AM to 9:30 PM'],
    nearbyDesc: 'serving KH Road (Double Road), Lakshmi Road, Langford Gardens, Hockey Stadium & Shanti Nagar BMTC TTMC',
  },
  'adugodi': {
    subtitle: 'Adugodi is a strategically located South Bangalore hub on Hosur Road right next to Koramangala. Spinzo brings its 30-minute pickup and express laundry service to every apartment and office here.',
    highlights: ['Strategic South Bangalore location along Hosur Main Road corridor', 'Directly adjacent to Koramangala 8th Block, Wilson Garden, and Dairy Circle', 'Fast access for busy tech professionals and long-time residents'],
    nearbyDesc: 'serving Adugodi Main Road, Hosur Road, Koramangala 8th Block border, and the Dairy Circle vicinity',
  },
  'sg-palya': {
    subtitle: 'SG Palya is the vibrant student and coliving hub bordering Christ University Central Campus, Nexus (Forum) Mall, and Dairy Circle. Instead of queuing for shared hostel washing machines or dealing with 500+ PPM borewell water, SG Palya students and professionals get 27-minute pickup, solo-drum RO washing at ₹85/kg, and late-evening slots until 10 PM.',
    highlights: ['Zero shared-machine hygiene risks — 1 order = 1 dedicated RO drum for Christ University & coliving PGs', 'Doorstep & reception pickups across Stanza Living, Zolo, Venkateshwara Layout & Bhavani Nagar', 'Same-day 6–8 hr Express cutoff at 3:30 PM with late-night delivery slots until 10:00 PM'],
    nearbyDesc: 'serving SG Palya Main Road, Christ University Back Gate, Venkateshwara Layout, Bhavani Nagar & Vishnu Garden',
  },
  'tavarekere': {
    subtitle: 'Tavarekere is a well-connected locality in South Bangalore, conveniently situated between Madiwala and BTM Layout. Spinzo makes laundry effortless here.',
    highlights: ['Strategic location between Madiwala and BTM Layout', 'Residential area with good road connectivity', 'Close to major tech parks and offices'],
    nearbyDesc: 'serving Tavarekere Main Road, Devaiahnapalya, and surrounding areas near Madiwala',
  },
  'madiwala': {
    subtitle: 'Madiwala is one of South Bangalore\'s most well-known localities, famous for the Madiwala Lake and its bustling bus stand. Spinzo provides fast laundry service to this busy neighborhood.',
    highlights: ['One of the most recognized localities in South Bangalore', 'Major transport hub with Madiwala Bus Stand', 'Mix of residential homes, apartments, and commercial areas'],
    nearbyDesc: 'serving Madiwala Main Road, Bishop Cotton School Road, and the area around Madiwala Bus Stand',
  },
  's-r-layout': {
    subtitle: 'S R Layout, Roopena Agrahara, and Virat Nagar sit just minutes from our BTM 1st Stage / Silk Board processing hub — giving residents rapid ~28-minute doorstep pickup, <35 PPM RO-water washing that beats local deep-borewell hardness, and reliable 6–8 hour Express delivery.',
    highlights: ['Just 10 minutes from our Silk Board hub for rapid 28-min pickups & zero monsoon drying delays', '<35 PPM RO-softened solo-drum wash eliminates 500–800 PPM Virat Nagar & NGR Layout borewell stiffness', 'Same-day 6–8 hr Express cutoff at 3:30 PM across S R Layout, Puttanna Garden & Roopena Agrahara'],
    nearbyDesc: 'serving S R Layout Main Road, Puttanna Garden, Roopena Agrahara, Virat Nagar & NGR Layout',
  },
  'harlur': {
    subtitle: 'Harlur is a rapidly growing residential belt off Sarjapur Road and HSR Layout. Busy professionals and families here count on Spinzo for 30-minute laundry pickup and delivery within hours.',
    highlights: ['Fast-growing residential area near HSR and Sarjapur Road', 'Popular with working professionals and young families', 'Close to Harlur Lake, Junnasandra, and Kudlu Gate'],
    nearbyDesc: 'serving Harlur Main Road, Harlur Lake Area, Junnasandra, and Kudlu Gate',
  },
  'begur': {
    subtitle: 'Begur is a key Southern suburb on the Hosur Road corridor linking Bangalore to Electronic City. Spinzo covers Begur and its surroundings with premium pickup and delivery.',
    highlights: ['Strategic location on the Sarjapur–Electronic City corridor', 'Growing residential community with many new apartments', 'Close to Gottigere, Nyanappanahalli, and Chikkanahalli'],
    nearbyDesc: 'serving Begur Main Road, Begur Hobli, Gottigere, and surrounding areas',
  },
  'sarjapur-road': {
    subtitle: 'Sarjapur Road is one of Bangalore\'s fastest-growing tech and residential corridors. From Sarjapur Junction to Devarabisanahalli, Spinzo brings same-day laundry pickup and delivery to this booming belt.',
    highlights: ['One of Bangalore\'s fastest-growing residential and IT corridors', 'High density of tech parks, apartments, and young professionals', 'Covers Carmelaram, Devarabisanahalli, Kodathi, and nearby areas'],
    nearbyDesc: 'serving Sarjapur Junction, Carmelaram, Devarabisanahalli, and Kodathi',
  },
  'electronic-city': {
    subtitle: 'Electronic City is home to some of India\'s largest IT campuses and tens of thousands of busy professionals. Spinzo delivers fast, premium laundry service right to your doorstep here.',
    highlights: ['One of India\'s largest IT employment hubs', 'Huge concentration of working professionals and hostels/PGs', 'Covers Phase 1 & 2, Neeladri Road, Konappana Agrahara'],
    nearbyDesc: 'serving Electronic City Phase 1 & 2, Neeladri Road, and Konappana Agrahara',
  },
  'bellandur': {
    subtitle: 'Bellandur is a thriving tech neighborhood along the Outer Ring Road, packed with working professionals and modern apartments. Spinzo provides 30-minute pickup and rapid delivery across Bellandur.',
    highlights: ['Major Outer Ring Road tech hub near Marathahalli and HSR', 'High density of working professionals and gated communities', 'Covers Bellandur Lake Area, Iblur Village, and HSR-adjacent zones'],
    nearbyDesc: 'serving Bellandur Outer Ring Road, Iblur Village, and the Bellandur Lake area',
  },
};

function SpeedComparisonTable({ area }) {
  const title = area
    ? `How ${area} Competitors Compare on Speed`
    : 'How Bangalore Laundry Services Compare';
  return (
    <section className="py-16 bg-[#F3EEFF] border-y border-[#160C28]/6">
      <div className="max-w-5xl mx-auto px-5 md:px-8 text-center">
        <span className="inline-block font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] bg-white px-3.5 py-1 rounded-full mb-3">
          SPEED BENCHMARK
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#160C28] mb-2 font-display">
          {title}
        </h2>
        <p className="text-[#3F4E6B] text-sm mb-8 max-w-xl mx-auto">
          Pickup-to-delivery turnaround for standard wash &amp; fold across South Bangalore.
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
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#7C3AED] text-white text-xs font-bold">
                        {s.rank}
                      </span>
                    ) : (
                      s.rank
                    )}
                  </td>
                  <td className="py-3 px-4 text-left">
                    <span className={s.ours ? 'text-[#7C3AED] font-extrabold' : 'text-[#160C28]'}>
                      {s.name}
                    </span>
                    {s.note && <span className="text-xs text-[#64748B] ml-1">({s.note})</span>}
                  </td>
                  <td className="py-3 px-4 text-[#3F4E6B] text-left">{s.pickup}</td>
                  <td className="py-3 px-4 text-left">
                    <span className={`font-bold ${s.ours ? 'text-[#059669]' : 'text-[#3F4E6B]'}`}>
                      {s.delivery}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-[#64748B] mt-6 max-w-lg mx-auto">
          SpinZo is 4–20× faster than every on-demand laundry service in South Bangalore.
        </p>
      </div>
    </section>
  );
}

function getUniqueFAQs(name) {
  return [
    {
      question: `Does Spinzo offer laundry pickup and delivery in ${name}?`,
      answer: `Absolutely! Spinzo provides free doorstep pickup and delivery across ${name}. Simply book through the app and our delivery partner will be at your location within 30 minutes. We collect your clothes, professionally clean them, and deliver them back fresh within hours.`
    },
    {
      question: `What laundry services are available in ${name}?`,
      answer: `Residents of ${name} can access our full range of services: Wash & Fold at ₹85/kg, Wash & Iron at ₹140/kg, Steam Ironing at ₹10/piece, and Blanket Wash starting at ₹299. All services include free pickup and delivery.`
    },
    {
      question: `How fast is the laundry delivery in ${name}?`,
      answer: `We deliver within 6-12 hours for Wash & Fold and Blanket Wash in ${name}. Wash & Iron and Steam Ironing are typically delivered within 24-48 hours. The entire process is trackable from our app.`
    },
    {
      question: `Which parts of ${name} does Spinzo cover?`,
      answer: `We cover ${name} comprehensively. Our service area includes all major blocks and roads. If you're unsure whether your specific location is covered, you can check instantly on our app by entering your address.`
    },
    {
      question: `How do I schedule a laundry pickup in ${name}?`,
      answer: `Scheduling is simple: download the Spinzo app from Google Play or the App Store, choose your service (Wash & Fold, Wash & Iron, Steam Ironing, or Blanket Wash), select your address in ${name}, and confirm your pickup. Our team arrives within 30 minutes.`
    },
  ];
}

const GEO_NEIGHBORS = {
  'btm-layout': ['hsr-layout', 'koramangala', 'jp-nagar', 'jayanagar', 'silk-board', 'tavarekere'],
  'hsr-layout': ['btm-layout', 'kudlu', 'koramangala', 'silk-board', 'bommanahalli', 'harlur', 'bellandur'],
  'kudlu': ['hsr-layout', 'bommanahalli', 'harlur', 'begur', 'btm-layout', 'electronic-city'],
  'koramangala': ['btm-layout', 'hsr-layout', 'madiwala', 'adugodi', 'sg-palya', 'silk-board'],
  'jayanagar': ['jp-nagar', 'btm-layout', 'wilson-garden', 'shanti-nagar', 'sg-palya'],
  'jp-nagar': ['jayanagar', 'btm-layout', 'bommanahalli', 'begur', 'silk-board'],
  'silk-board': ['btm-layout', 'hsr-layout', 'madiwala', 'bommanahalli', 'koramangala', 'kudlu'],
  'bommanahalli': ['kudlu', 'hsr-layout', 'btm-layout', 'silk-board', 'begur', 's-r-layout'],
  'wilson-garden': ['jayanagar', 'shanti-nagar', 'adugodi', 'koramangala'],
  'shanti-nagar': ['wilson-garden', 'jayanagar', 'adugodi', 'koramangala'],
  'adugodi': ['koramangala', 'sg-palya', 'wilson-garden', 'madiwala'],
  'sg-palya': ['koramangala', 'tavarekere', 'madiwala', 'btm-layout'],
  'tavarekere': ['btm-layout', 'sg-palya', 'madiwala', 'koramangala'],
  'madiwala': ['silk-board', 'koramangala', 'tavarekere', 'btm-layout', 'hsr-layout'],
  's-r-layout': ['bommanahalli', 'silk-board', 'btm-layout', 'kudlu'],
  'harlur': ['hsr-layout', 'kudlu', 'bellandur', 'sarjapur-road'],
  'begur': ['kudlu', 'bommanahalli', 'jp-nagar', 'electronic-city'],
  'sarjapur-road': ['bellandur', 'harlur', 'hsr-layout', 'kudlu'],
  'electronic-city': ['kudlu', 'begur', 'bommanahalli', 'hsr-layout'],
  'bellandur': ['hsr-layout', 'harlur', 'sarjapur-road', 'koramangala'],
};

function getNearbyLinks(slug) {
  const neighborSlugs = GEO_NEIGHBORS[slug];
  if (neighborSlugs) {
    return neighborSlugs
      .map((s) => SERVICE_LOCATIONS.find((l) => l.slug === s))
      .filter(Boolean);
  }
  const currentIndex = SERVICE_LOCATIONS.findIndex(l => l.slug === slug);
  const nearby = [];
  if (currentIndex > 0) nearby.push(SERVICE_LOCATIONS[currentIndex - 1]);
  if (currentIndex < SERVICE_LOCATIONS.length - 1) nearby.push(SERVICE_LOCATIONS[currentIndex + 1]);
  return nearby;
}

export async function generateStaticParams() {
  return SERVICE_LOCATIONS.map(l => ({ location: l.slug }));
}

export async function generateMetadata({ params }) {
  const { location } = await params;
  const loc = getLocationBySlug(location);
  if (!loc) return { title: 'Location Not Found' };

  const locationName = loc.name;
  const areaAbbrs = {
    'jayanagar': '3rd & 4th Block, Ashoka Pillar',
    'jp-nagar': 'All 5 Phases, Ranga Shankara',
    'btm-layout': '1st & 2nd Stage, BTM Lake',
    'silk-board': 'Metro Station, 18-min Pickup',
    'koramangala': 'All 8 Blocks, Forum Mall',
    'hsr-layout': 'All 7 Sectors, Agara Lake',
    'kudlu': 'HSR Extension, Gottigere',
    'bommanahalli': 'Hosur Road, Metro Station',
    'wilson-garden': 'Lalbagh West, NIMHANS',
    'shanti-nagar': 'Bus Stand, Richmond Circle',
    'adugodi': 'Dairy Circle, Hosur Road',
    'sg-palya': 'Christ University, Madiwala',
    'tavarekere': 'Madiwala Lake, BTM',
    'madiwala': 'Lake Area, Bus Stand',
    's-r-layout': 'Puttanna Garden, Bommanahalli',
    'harlur': 'Sarjapur Road, HSR Backside',
    'begur': 'Begur Fort, Bannerghatta Rd',
    'sarjapur-road': 'Carmelaram, Tech Parks',
    'electronic-city': 'Phase 1 & 2, Infosys',
    'bellandur': 'ORR, Ecospace, Iblur',
  };
  const abbr = areaAbbrs[loc.slug] || `${(loc.nearby || [''])[0]}`;
  const pickup = loc.pickupTime || '30-min';

  const title = `Laundry Service in ${locationName}, Bangalore | 30-Min Pickup · 6-Hr Express · ₹85/kg`;

  const rawDesc = `Laundry service in ${locationName} (${abbr}): ${pickup} doorstep pickup, 6-hr express, ₹85/kg Wash & Fold, ₹10/pc Steam Iron. ₹300 off first 3 orders (SPINZO100).`;
  const description = rawDesc.length <= 160 ? rawDesc : rawDesc.slice(0, 160).replace(/\s+\S*$/, '');

  return {
    title,
    description,
    alternates: {
      canonical: `https://spinzonow.com/locations/${location}`
    },
    openGraph: {
      title,
      description,
      url: `https://spinzonow.com/locations/${location}`,
      siteName: 'Spinzo',
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: 'https://spinzonow.com/SpinZo.png',
          width: 512,
          height: 512,
          alt: `Laundry Service in ${locationName} - Spinzo`,
        },
      ],
    },
  };
}

export default async function LocationPage({ params }) {
  const { location } = await params;
  const loc = getLocationBySlug(location);

  if (!loc) {
    notFound();
  }

  const { name, nearby, keywords, landmarks, pickupTime, localReview, pincode, hubNote, accessNote, apartments, waterNote, pickupCutoff } = loc;
  const content = locationSpecificContent[loc.slug] || {
    subtitle: `${name} is a vibrant neighborhood in South Bangalore that Spinzo proudly serves with premium laundry pickup and delivery.`,
    highlights: ['Residential area with busy professionals', 'Growing demand for convenient doorstep services', 'Part of Spinzo\'s expanding South Bangalore coverage'],
    nearbyDesc: `serving ${name} and its surrounding areas`,
  };
  const uniqueFAQs = getUniqueFAQs(name);
  const nearbyLocations = getNearbyLinks(loc.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['DryCleaningOrLaundry', 'LocalBusiness'],
    '@id': `https://spinzonow.com/locations/${loc.slug}#localbusiness`,
    parentOrganization: { '@id': 'https://spinzonow.com/#org' },
    name: `Spinzo Laundry ${name}`,
    image: 'https://spinzonow.com/SpinZo.png',
    url: `https://spinzonow.com/locations/${loc.slug}`,
    telephone: '+917676878832',
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      postalCode: pincode || '560068',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '22:00',
      },
    ],
    areaServed: {
      '@type': 'Place',
      name: name,
      containedInPlace: {
        '@type': 'City',
        name: 'Bangalore'
      }
    },
    serviceArea: {
      '@type': 'Place',
      name: nearby.slice(0, 5).join(', ')
    },
    description: `Professional laundry, wash & fold, steam ironing, and gentle stain-care service in ${name}, Bangalore. 30-min pickup and 6-12 hour delivery.`,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: uniqueFAQs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://spinzonow.com' },
      { '@type': 'ListItem', position: 2, name: `Laundry Service in ${name}`, item: `https://spinzonow.com/locations/${loc.slug}` }
    ]
  };

  return (
    <div className="flex flex-col min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <Navbar />
      <main className="bg-[#FAF8F3] text-[#160C28]">
        {/* Hero Section with location name */}
        <section className="relative pt-10 pb-14 md:pt-14 md:pb-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 md:px-8 relative">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="inline-flex items-center gap-2 font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] bg-[#F3EEFF] px-3.5 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10E5B2]" />
                  {pincode ? `${name.toUpperCase()} · ${pincode}` : `${name.toUpperCase()} DISPATCH ZONE`}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.035em] leading-[1.02] text-[#160C28] mb-4 font-display">
                Laundry Service in{" "}
                <em className="font-editorial font-normal italic text-[#7C3AED]">
                  {name}
                </em>
              </h1>
              <p className="text-base sm:text-lg text-[#3F4E6B] leading-[1.65] mb-4">
                {content.subtitle}
              </p>
              <p className="text-sm font-semibold text-[#160C28] mb-1.5">
                Serving {content.nearbyDesc}.
              </p>
              {landmarks && (
                <p className="text-xs sm:text-sm text-[#64748B]">
                  <span className="font-semibold text-[#3F4E6B]">Local landmarks:</span> {landmarks.join(', ')}
                </p>
              )}

              {/* Hub note */}
              {hubNote && (
                <div className="mt-4 p-4 bg-[#F3EEFF] border border-[#7C3AED]/20 rounded-2xl">
                  <p className="text-sm text-[#160C28] font-bold">{hubNote}</p>
                </div>
              )}

              {/* Key USPs strip */}
              <div className="flex flex-wrap gap-2.5 mt-6">
                <span className="font-spec text-xs font-bold text-[#7C3AED] bg-white px-3.5 py-1.5 rounded-full border border-[#E4E8F0] shadow-xs">
                  {pickupTime || '30-min'} pickup
                </span>
                <span className="font-spec text-xs font-bold text-[#064E3B] bg-[#D1FAE5] px-3.5 py-1.5 rounded-full">
                  Free doorstep delivery
                </span>
                <span className="font-spec text-xs font-bold text-[#160C28] bg-white px-3.5 py-1.5 rounded-full border border-[#E4E8F0] shadow-xs">
                  1 Order = 1 Solo Drum
                </span>
              </div>

              {/* CTA */}
              <div className="mt-6">
                <LocationHeroCTA slug={loc.slug} name={name} />
              </div>
            </div>

            {/* Nearby areas card */}
            <div className="mt-10 p-6 spinzo-card rounded-[24px] max-w-2xl">
              <p className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] mb-3">
                STREETS &amp; POCKETS WE COVER IN {name.toUpperCase()}
              </p>
              <div className="flex flex-wrap gap-2">
                {nearby.slice(0, 6).map((area) => (
                  <span key={area} className="text-xs sm:text-sm font-semibold bg-[#F3EEFF] text-[#160C28] px-3.5 py-1.5 rounded-full">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Local Proof Section */}
        {localReview && (
          <section className="py-8 bg-[#F3EEFF] border-y border-[#160C28]/6">
            <div className="max-w-7xl mx-auto px-5 md:px-8">
              <div className="flex items-start sm:items-center gap-4 spinzo-card p-6 rounded-[24px]">
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 bg-[#7C3AED] text-white rounded-full font-extrabold text-lg font-display">
                  {localReview.name.charAt(0)}
                </div>
                <div>
                  <div className="flex text-[#FFB324] text-sm mb-1">
                    ★★★★★
                  </div>
                  <p className="text-[#160C28] font-medium">&ldquo;{localReview.text}&rdquo;</p>
                  <p className="font-spec text-xs text-[#64748B] mt-1.5 uppercase tracking-[0.04em]">
                    — {localReview.name}, {name} Resident
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Why This Area Section */}
        <section className="py-14 md:py-18 bg-white">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="max-w-3xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#160C28] mb-6 font-display">
                Why {name} Residents Choose SpinZo
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {content.highlights.map((h, i) => (
                <div key={i} className="p-6 bg-[#FAF8F3] rounded-[22px] border border-[#E4E8F0]">
                  <p className="text-[#3F4E6B] text-sm sm:text-[15px] leading-relaxed font-medium">{h}</p>
                </div>
              ))}
            </div>
            {accessNote && (
              <div className="mt-6 max-w-3xl p-5 bg-[#F3EEFF] rounded-2xl border border-[#7C3AED]/15">
                <p className="text-sm text-[#160C28] leading-relaxed">
                  <span className="font-bold text-[#7C3AED]">Rider note:</span> {accessNote}
                </p>
              </div>
            )}
            {(waterNote || apartments?.length > 0 || pickupCutoff) && (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                {waterNote && (
                  <div className="p-6 bg-[#FAF8F3] rounded-[22px] border border-[#E4E8F0]">
                    <p className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] mb-2">
                      LOCAL WATER HARDNESS &amp; RO CARE
                    </p>
                    <p className="text-sm text-[#3F4E6B] leading-relaxed">{waterNote}</p>
                  </div>
                )}
                {apartments?.length > 0 && (
                  <div className="p-6 bg-[#FAF8F3] rounded-[22px] border border-[#E4E8F0]">
                    <p className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] mb-2">
                      APARTMENTS, SOCIETIES &amp; PGS SERVED
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#3F4E6B]">
                      {apartments.map((apt) => (
                        <li key={apt}>• {apt}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {pickupCutoff && (
                  <div className="p-6 bg-[#FAF8F3] rounded-[22px] border border-[#E4E8F0]">
                    <p className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C3AED] mb-2">
                      {name.toUpperCase()} PICKUP CUTOFFS
                    </p>
                    <p className="text-sm text-[#3F4E6B] leading-relaxed">{pickupCutoff}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Interactive Local Cost & ETA Estimator */}
        <LaundryCalculator defaultArea={loc.slug} />

        {/* Services Section */}
        <Services />

        {/* Location-specific pricing */}
        <section className="py-16 bg-white border-t border-[#E4E8F0]">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <h2 className="text-3xl font-extrabold text-[#160C28] mb-2 text-center font-display">
              Laundry Service Prices in {name}
            </h2>
            <p className="text-[#3F4E6B] text-center mb-10 max-w-2xl mx-auto text-sm sm:text-base">
              Transparent weight-based pricing. Live digital weighing at your door. Free pickup and delivery in {name}.
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-6xl mx-auto">
              {SERVICES.map((item) => {
                const targetUrl = hasIntersectionPage(loc.slug, item.slug)
                  ? `/locations/${loc.slug}/${item.slug}`
                  : `/services/${item.slug}`;
                return (
                  <Link
                    key={item.slug}
                    href={targetUrl}
                    className="group spinzo-card spinzo-card-hover rounded-[24px] p-5 text-center block"
                  >
                    <div className="font-spec text-[10.5px] font-bold text-[#7C3AED] uppercase tracking-[0.06em] mb-1.5">
                      {item.turnaround || 'Express'}
                    </div>
                    <h3 className="font-extrabold text-[#160C28] group-hover:text-[#7C3AED] transition-colors font-display text-base">
                      {item.shortName || item.name}
                    </h3>
                    <p className="text-2xl font-extrabold text-[#160C28] mt-2 mb-3 font-display">
                      {item.price}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#7C3AED]">
                      {hasIntersectionPage(loc.slug, item.slug) ? `${item.shortName} in ${name} →` : `View details →`}
                    </span>
                  </Link>
                );
              })}
            </div>
            <div className="text-center mt-8">
              <Link href="/pricing" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7C3AED] hover:underline">
                View Full Rate Card · Wash &amp; Fold ₹85/kg · Steam Ironing ₹10/pc →
              </Link>
            </div>
          </div>
        </section>

        {/* Speed Comparison Table */}
        <SpeedComparisonTable area={name} />

        {/* Near Me SEO Block */}
        <section className="py-12 bg-white">
          <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
            <p className="text-[#3F4E6B] text-sm leading-relaxed">
              <strong>Looking for &ldquo;laundry service near me&rdquo; in {name}?</strong> SpinZo is South Bangalore&apos;s fastest solo-drum laundry pickup and delivery service in {name}.
              We pick up your clothes within 30 minutes and return them fresh within hours — Wash &amp; Fold, Wash &amp; Iron, Steam Ironing, or Blanket Wash — with <strong>free doorstep pickup and delivery</strong> across {name}.
            </p>
          </div>
        </section>

        <HowItWorks />
        <Testimonials />

        {/* Location-specific FAQ */}
        <FAQ customFaqs={uniqueFAQs} />

        {/* Nearby Locations Internal Links */}
        {nearbyLocations.length > 0 && (
          <section className="py-14 bg-[#F3EEFF] border-t border-[#160C28]/6">
            <div className="max-w-7xl mx-auto px-5 md:px-8">
              <h2 className="text-2xl font-extrabold text-[#160C28] mb-6 font-display text-center">
                Also Serving Nearby Areas
              </h2>
              <div className="flex flex-wrap justify-center gap-2.5">
                {nearbyLocations.map((n) => (
                  <Link
                    key={n.slug}
                    href={`/locations/${n.slug}`}
                    className="px-4 py-2 bg-white rounded-full border border-[#E4E8F0] text-[#160C28] hover:bg-[#7C3AED] hover:text-white hover:border-[#7C3AED] transition-all text-xs sm:text-sm font-bold"
                  >
                    Laundry Service in {n.name} →
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}