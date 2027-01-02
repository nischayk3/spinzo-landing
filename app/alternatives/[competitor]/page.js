import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from "@/components/Navbar";
import { Services } from "@/components/Services";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { BookingCTA } from "@/components/BookingCTA";
import { getCompetitor, COMPETITORS, COMPETITOR_SLUGS } from "@/lib/competitors";

// Only these competitors get alternative pages — the ones with the most
// review complaints and switch-intent search volume.
const ALTERNATIVE_SLUGS = ['bumbledry', 'tumbledry', 'laundrokart', 'washho', 'laundrymate', 'uclean', 'dhobermans', 'the-laundry-basket'];

export async function generateStaticParams() {
  return ALTERNATIVE_SLUGS.map((competitor) => ({ competitor }));
}

export async function generateMetadata({ params }) {
  const { competitor } = await params;
  const comp = getCompetitor(competitor);
  if (!comp) return { title: 'Not Found' };

  const title = `Best ${comp.name} Alternative in Bangalore | Spinzo`;
  const description = `Looking for a ${comp.name} alternative in Bangalore? Spinzo offers 30-min pickup, 6-hr delivery & ₹85/kg across South Bangalore. No minimums.`;  // 143 chars, fits

  return {
    title,
    description,
    alternates: {
      canonical: `https://spinzonow.com/alternatives/${competitor}`
    },
    openGraph: {
      title: `Why South Bangalore is Switching from ${comp.name} to Spinzo`,
      description: `${comp.name} delay? Spinzo picks up in 30 mins and delivers in 6 hours — ₹85/kg, no minimum, free doorstep service.`,
      url: `https://spinzonow.com/alternatives/${competitor}`,
      siteName: 'Spinzo',
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: 'https://spinzonow.com/SpinZo.png',
          width: 512,
          height: 512,
          alt: `Best ${comp.name} Alternative - Spinzo Laundry`,
        },
      ],
    },
  };
}

function renderAlternativeContent(comp, slug) {
  const content = {};
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [] };

  if (slug === 'bumbledry') {
    content.header = 'Is BumbleDry Not Working Out?';
    content.intro = `BumbleDry launched in 2024 and has grown fast — 10k+ customers, good Instagram presence, strong local SEO. But a 2–3 day turnaround and ₹95–99/kg pricing means you're waiting days for what could be delivered the same day.`;
    content.commonComplaints = [
      { text: '3+ days and laundry still not delivered', source: 'Instagram Oct 2026', detail: '"They haven\'t delivered my clothes it\'s 3 days now" — @shiva_g_1209 on an official BumbleDry reel' },
      { text: 'Customer service doesn\'t respond', source: 'Instagram Oct 2026', detail: '"Very bad service. Not responding for calls and messages. Waste of your time." — @plr2946' },
      { text: 'Clothes not returned at all', source: 'Instagram Oct 2026', detail: '"Very bad experience. They have not yet returned my clothes. Their customer support is worst." — @mana.nkathuria' },
      { text: '₹299 minimum order', source: 'BumbleDry website', detail: 'Minimum order of ₹299 locks you in even if you only need a few items washed' },
    ];
    faqLd.mainEntity.push(
      { '@type': 'Question', name: 'Is BumbleDry available in Koramangala?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, BumbleDry covers Koramangala blocks 1–8. But their standard turnaround is 2–3 days. Spinzo delivers the same Koramangala area in 6–12 hours.' } },
      { '@type': 'Question', name: 'Is BumbleDry cheaper than Spinzo?', acceptedAnswer: { '@type': 'Answer', text: 'No. BumbleDry charges ₹95/kg for Wash & Fold (₹99 on web). Spinzo charges ₹85/kg with no minimum order. BumbleDry also has a ₹299 minimum, which Spinzo does not.' } },
    );
    content.whySpinzoBetter = 'Spinzo is 4–8× faster than BumbleDry (6–12 hours vs 2–3 days), ₹10/kg cheaper, and has no minimum order. We also have an express same-day option for ₹149/kg that BumbleDry doesn\'t offer at all.';
  } else if (slug === 'tumbledry') {
    content.header = 'Tired of Tumbledry\'s Delays & Per-Piece Pricing?';
    content.intro = `Tumbledry is India's largest laundry chain with 1,600+ stores and 40L+ customers. But their franchise model means quality varies by location, their per-piece pricing is expensive for bulk laundry, and scheduled pickup means you wait 24+ hours just for collection.`;
    content.commonComplaints = [
      { text: 'Expensive for bulk laundry', source: 'Justdial reviews', detail: '"Per-piece pricing costs 60%+ more for bulk laundry compared to per-kg services." Tumbledry charges ₹25–40/piece, vs Spinzo\'s ₹85/kg flat.' },
      { text: 'Clothes missing or delayed', source: 'Reddit r/hyderabad', detail: '"Tumbledry lost my clothes worth ₹25-30k. What recourse do I have?" — multiple Reddit threads about lost garments.' },
      { text: 'Rude behaviour from staff', source: 'Justdial / Reddit', detail: 'Multiple complaints about rude staff, poor communication, and "wrong information provided by customer care agents."' },
      { text: 'Clothes returned stained', source: 'Justdial reviews', detail: '"Some customers complained about clothes being mishandled or stained" and "returned in worse condition than before."' },
    ];
    faqLd.mainEntity.push(
      { '@type': 'Question', name: 'Is Tumbledry or Spinzo cheaper?', acceptedAnswer: { '@type': 'Answer', text: 'Spinzo is significantly cheaper for bulk laundry. Tumbledry charges ₹25–40 per piece (≈₹160–280/kg). Spinzo charges ₹85/kg flat. For a typical 5kg weekly load, Spinzo is ₹425 vs Tumbledry\'s ₹800–1400.' } },
      { '@type': 'Question', name: 'Is Tumbledry faster than Spinzo?', acceptedAnswer: { '@type': 'Answer', text: 'No. Spinzo picks up in 30 minutes and delivers in 6–12 hours. Tumbledry operates on scheduled pickup (next-day) and 24-hour delivery.' } },
    );
    content.whySpinzoBetter = 'Spinzo is 4× faster (6-12h vs 24h+), 60% cheaper for bulk laundry (₹85/kg vs ₹25–40/piece), and operates as in-house dark stores rather than franchise-dependent outlets. Quality is consistent because we run our own operations.';
  } else if (slug === 'laundrokart') {
    content.header = 'Waiting 4–5 Days for Your Laundry?';
    content.intro = `LaundroKart has been in Bangalore since 2016 — they're the most experienced operator in the city. But their 4–5 day turnaround is the slowest of any on-demand laundry service, and per-piece pricing (₹23/piece ≈ ₹115–150/kg) adds up fast for anyone washing more than a few items.`;
    content.commonComplaints = [
      { text: 'Very slow delivery — 4–5 days', source: 'Reddit r/bangalore', detail: '"Beware of LaundroKart. After 3 days when I checked the clothes I was disappointed." — u/anon, Reddit.' },
      { text: 'Unprofessional communication', source: 'Trustpilot', detail: '"Extremely unprofessional. They have a scheduling assistant but neither is the pickup done on time nor is the delivery." — Trustpilot review.' },
      { text: 'Expensive for bulk loads', source: 'User reports', detail: '₹23/piece (≈₹115–150/kg) means a 5kg load costs ₹575–750 vs ₹425 at Spinzo.' },
      { text: 'No express or urgent option', source: 'LaundroKart website', detail: 'All orders follow the same 4–5 day queue regardless of urgency.' },
    ];
    faqLd.mainEntity.push(
      { '@type': 'Question', name: 'How fast is LaundroKart delivery?', acceptedAnswer: { '@type': 'Answer', text: 'LaundroKart standard delivery is 4–5 days. Spinzo delivers in 6–12 hours — 8–16× faster.' } },
      { '@type': 'Question', name: 'Does Spinzo serve Silk Board?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Spinzo has a dark store at Silk Board serving Central Silk Board Colony, BTM 2nd Stage, Madiwala, and the entire junction area. Pickup time is 18 minutes.' } },
    );
    content.whySpinzoBetter = 'Spinzo is 8–16× faster than LaundroKart (6–12h vs 4–5 days), cheaper at ₹85/kg vs their ₹23/piece, and has no minimum order. We also offer same-day express at ₹149/kg — something LaundroKart doesn\'t have at all.';
  } else if (slug === 'washho') {
    content.header = 'Washho Too Slow? Try Same-Day Laundry';
    content.intro = 'Washho offers laundry service across Bangalore, Delhi, Hyderabad, and other cities with a 72-hour turnaround and ₹89/kg pricing. While their pricing is close to Spinzo\'s, their 3-day delivery means you\'re waiting 3x longer than Spinzo\'s 6-hour turnaround.';
    content.commonComplaints = [
      { text: '72-hour standard delivery', source: 'Washho website', detail: 'Washho\'s standard turnaround is 72 hours. Spinzo delivers in 6–12 hours — 6–12× faster.' },
      { text: 'No same-day or express option', source: 'Washho website', detail: 'Washho doesn\'t offer same-day delivery. Spinzo\'s Express service delivers in 6 hours.' },
      { text: 'Limited Bangalore area coverage', source: 'User reports', detail: 'Washho focuses on specific zip codes; not all South Bangalore neighborhoods are covered.' },
    ];
    faqLd.mainEntity.push(
      { '@type': 'Question', name: 'Is Washho cheaper than Spinzo?', acceptedAnswer: { '@type': 'Answer', text: 'Washho charges ₹89/kg vs Spinzo\'s ₹85/kg — Spinzo is ₹4/kg cheaper. But the real difference is speed: 6 hours vs 72 hours.' } },
      { '@type': 'Question', name: 'Does Washho offer same-day delivery?', acceptedAnswer: { '@type': 'Answer', text: 'No. Washho\'s standard turnaround is 72 hours. Spinzo offers Express Same-Day delivery in 6 hours at ₹149/kg.' } },
    );
    content.whySpinzoBetter = 'Spinzo is 6–12× faster (6–12 hours vs 72 hours), ₹4/kg cheaper (₹85/kg vs ₹89/kg), and offers same-day express that Washho doesn\'t have at all.';
  } else if (slug === 'laundrymate') {
    content.header = 'LaundryMate Taking Too Long?';
    content.intro = `LaundryMate is Bangalore's best-funded laundry startup (₹50Cr+ raised). They offer a 50,000 sq ft facility and a "Sprint" 4-hour express service. But their standard wash & fold is ₹140+/kg — 65% more expensive than Spinzo — and customer complaints on Reddit suggest inconsistent quality.`;
    content.commonComplaints = [
      { text: '₹140/kg vs Spinzo\'s ₹85/kg', source: 'Public rate card', detail: 'LaundryMate charges ₹140+/kg for standard wash & fold. Spinzo is ₹85/kg — 39% cheaper for the same daily load.' },
      { text: '24–48 hour standard delivery', source: 'Service terms', detail: 'Standard turnaround takes 1–2 days, whereas Spinzo delivers Wash & Fold in 6–12 hours.' },
      { text: 'Inconsistent turnaround on busy weekends', source: 'Reddit r/bangalore', detail: 'Customers report weekend backlog delays and slower support resolution during peak rain and festive weeks.' },
    ];
    faqLd.mainEntity.push(
      { '@type': 'Question', name: 'Is LaundryMate or Spinzo cheaper?', acceptedAnswer: { '@type': 'Answer', text: 'Spinzo is significantly cheaper. Standard Wash & Fold is ₹85/kg at Spinzo vs ₹140+/kg at LaundryMate. For a typical 5kg weekly load: ₹425 vs ₹700+' } },
      { '@type': 'Question', name: 'Does LaundryMate offer free pickup?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, LaundryMate offers free pickup like Spinzo. But their pricing is 65% higher for the same service.' } },
    );
    content.whySpinzoBetter = 'Spinzo is ₹85/kg vs LaundryMate\'s ₹140/kg — 39% cheaper for the same service. Both offer free pickup, but Spinzo delivers in 6–12 hours vs LaundryMate\'s 24 hours.';
  } else if (slug === 'uclean') {
    content.header = 'UClean Not Cutting It? Switch to Spinzo';
    content.intro = 'UClean is a franchise-based laundry chain with 450+ stores across India. Because each outlet is independently franchised, service quality and turnaround vary by store, and pricing is rarely upfront before pickup.';
    content.commonComplaints = [
      { text: 'Franchise quality inconsistency', source: 'User reports', detail: 'As a franchise chain, UClean quality depends on the individual franchise owner. Spinzo operates in-house with consistent quality control.' },
      { text: 'Opaque pricing before booking', source: 'Customer feedback', detail: 'Per-piece and store-specific pricing can vary across outlets. Spinzo publishes flat ₹85/kg rates with live digital weighing at your doorstep.' },
      { text: '24–48 hour turnaround', source: 'Service terms', detail: 'No 30-minute instant pickup or 6-hour same-day turnaround across South Bangalore.' },
    ];
    faqLd.mainEntity.push(
      { '@type': 'Question', name: 'Does UClean serve all of Bangalore?', acceptedAnswer: { '@type': 'Answer', text: 'UClean has select franchise stores in Bangalore but doesn\'t offer the hyper-local coverage Spinzo does across 20 South Bangalore neighborhoods.' } },
      { '@type': 'Question', name: 'Is UClean cheaper than Spinzo?', acceptedAnswer: { '@type': 'Answer', text: 'UClean\'s franchise pricing varies by location. Spinzo offers transparent ₹85/kg pricing with no hidden fees across all 20 service areas.' } },
    );
    content.whySpinzoBetter = 'Spinzo offers consistent quality (in-house operations, not franchises), transparent ₹85/kg pricing, hyper-local coverage across 20 Bangalore neighborhoods, and real-time app tracking. UClean can\'t match the local focus.';
  } else if (slug === 'dhobermans') {
    content.header = 'Need Faster Than 24-Hour Turnaround in HSR?';
    content.intro = 'dhobermans is a local HSR Sector 1 laundry charging ₹100/kg bundled with ironing and 24-hour delivery within a 5 km radius. If you need 6-hour same-day delivery, live app tracking, or don\'t want to pay for ironing on everyday gym wear and towels, Spinzo is faster and cheaper.';
    content.commonComplaints = [
      { text: 'No 6-hour same-day turnaround', source: 'Service terms', detail: 'Standard delivery is 24 hours. Spinzo picks up in ~27 mins in HSR and delivers Wash & Fold in 6–12 hours.' },
      { text: '₹100/kg bundled even when you only need Wash & Fold', source: 'Public rate card', detail: 'Spinzo lets you pay ₹85/kg for everyday Wash & Fold and only pay for ironing on office wear.' },
      { text: 'Limited 5 km radius & WhatsApp-only booking', source: 'Public listing', detail: 'No dedicated mobile app with live rider tracking, and limited coverage outside HSR Sector 1.' },
    ];
    faqLd.mainEntity.push(
      { '@type': 'Question', name: 'Is Spinzo faster than dhobermans in HSR Layout?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Spinzo picks up in ~27 minutes across all 7 sectors of HSR Layout and delivers Wash & Fold in 6–12 hours, vs 24 hours at dhobermans.' } },
      { '@type': 'Question', name: 'Is Spinzo cheaper than dhobermans for everyday laundry?', acceptedAnswer: { '@type': 'Answer', text: 'For Wash & Fold (t-shirts, jeans, gym wear, towels), Spinzo is ₹85/kg vs ₹100/kg at dhobermans — saving ₹15/kg on every order.' } },
    );
    content.whySpinzoBetter = 'Spinzo delivers 2–4× faster (6–12 hours vs 24 hours), saves ₹15/kg on everyday Wash & Fold, covers 20 South Bangalore neighborhoods, and gives you live app tracking and digital doorstep weighing.';
  } else if (slug === 'the-laundry-basket') {
    content.header = 'Tired of 48-Hour Waits at The Laundry Basket?';
    content.intro = 'The Laundry Basket is a long-standing Bangalore franchise chain across Jayanagar and JP Nagar. While established, franchise-based processing and 48-hour turnarounds can feel slow compared to Spinzo\'s 30-minute pickup and 6-hour delivery.';
    content.commonComplaints = [
      { text: '48-hour standard turnaround', source: 'Service terms', detail: 'Waiting two full days for everyday laundry is inconvenient when Spinzo returns Wash & Fold in 6–12 hours.' },
      { text: 'Franchise-dependent consistency', source: 'Justdial / Magicpin reviews', detail: 'Quality and stain handling vary across outlets. Spinzo processes every order in-house at our South Bangalore hub.' },
      { text: 'Variable per-piece pricing', source: 'Customer feedback', detail: 'Spinzo offers flat ₹85/kg Wash & Fold weighed live on a digital scale at your doorstep.' },
    ];
    faqLd.mainEntity.push(
      { '@type': 'Question', name: 'Does Spinzo serve Jayanagar and JP Nagar?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Spinzo covers all blocks of Jayanagar (29 min avg pickup) and all phases of JP Nagar (32 min avg pickup) with free doorstep service.' } },
      { '@type': 'Question', name: 'How much faster is Spinzo than The Laundry Basket?', acceptedAnswer: { '@type': 'Answer', text: 'Spinzo delivers Wash & Fold in 6–12 hours vs 48 hours standard turnaround at The Laundry Basket — 4–8× faster.' } },
    );
    content.whySpinzoBetter = 'Spinzo combines centralized in-house quality control with 30-minute pickup, 6–12 hour turnaround, and transparent ₹85/kg pricing across Jayanagar, JP Nagar, and 18 more South Bangalore neighborhoods.';
  }

  return { content, faqLd };
}

export default async function AlternativePage({ params }) {
  const { competitor } = await params;
  const comp = getCompetitor(competitor);
  if (!comp || !ALTERNATIVE_SLUGS.includes(competitor)) {
    notFound();
  }

  const { content, faqLd } = renderAlternativeContent(comp, competitor);

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://spinzonow.com' },
      { '@type': 'ListItem', position: 2, name: 'Pricing & Comparisons', item: 'https://spinzonow.com/pricing' },
      { '@type': 'ListItem', position: 3, name: `${comp.name} Alternative`, item: `https://spinzonow.com/alternatives/${competitor}` }
    ]
  };

  return (
    <div className="flex flex-col min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-24 pb-12 md:pt-28 md:pb-16 bg-gradient-to-b from-[#F3EEFF] to-white overflow-hidden">
          <div className="max-w-4xl mx-auto px-6 md:px-8">
            <div className="text-center mb-8">
              <span className="text-sm font-medium text-[#7C3AED] bg-[#7C3AED]/5 px-3 py-1 rounded-full mb-4 inline-block">
                {comp.name} Alternative
              </span>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-[#160C28] mb-4 font-display">
                {content.header}
              </h1>
              <p className="text-lg md:text-xl text-zinc-600 leading-relaxed max-w-2xl mx-auto mb-6">
                {content.intro}
              </p>
              <div className="flex flex-col items-center justify-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7C3AED] bg-[#F3EEFF] px-4 py-1.5 rounded-full border border-[#7C3AED]/20">
                  🎉 Switch to Spinzo: ₹300 off your first 3 orders — code <strong className="text-[#160C28]">SPINZO100</strong>
                </span>
                <div className="flex flex-wrap justify-center gap-3 mt-1">
                  <BookingCTA
                    href="https://spinzonow.onelink.me/SVxb/89uz4xf3"
                    isAppLink
                    planName={`Alternative App - ${comp.name}`}
                    overrideParams={{ af_adset: competitor, deep_link_value: "SPINZO100" }}
                    extra={{ competitor }}
                    className="inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-lg px-6 py-3 text-sm font-bold transition-colors"
                  >
                    Download Spinzo App
                  </BookingCTA>
                  <BookingCTA
                    href={`https://spinzo.in/?alt=${competitor}&coupon=SPINZO100`}
                    planName={`Alternative Web - ${comp.name}`}
                    extra={{ competitor }}
                    className="inline-flex items-center gap-2 bg-white text-zinc-900 border border-zinc-300 hover:bg-zinc-50 rounded-lg px-5 py-3 text-sm font-semibold transition-colors"
                  >
                    Use Web App (No Install) &rarr;
                  </BookingCTA>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Speed advantage banner */}
        <section className="py-6 bg-[#140A26] text-center">
          <p className="text-white text-sm md:text-base font-semibold">
            ⚡ Spinzo delivers in <span className="text-green-400">6–12 hours</span>. {comp.name} takes <span className="text-amber-400">{comp.delivery}</span>. Why wait?
          </p>
        </section>

        {/* Common Complaints */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 md:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#160C28] mb-2 text-center font-display">
              Common {comp.name} Complaints
            </h2>
            <p className="text-zinc-500 text-sm text-center mb-8 max-w-xl mx-auto">
              The most frequent issues reported by {comp.name} users — sourced from Justdial, Reddit, Instagram, and Trustpilot reviews.
            </p>
            <div className="space-y-6 max-w-3xl mx-auto">
              {content.commonComplaints.map((c, i) => (
                <div key={i} className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center font-bold shrink-0 text-sm">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-zinc-900 mb-1">{c.text}</h3>
                      <p className="text-sm text-zinc-600 mb-1">&ldquo;{c.detail}&rdquo;</p>
                      <span className="text-xs text-red-400 font-medium">Source: {c.source}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Spinzo */}
        <section className="py-14 bg-[#F3EEFF]/60 border-y border-[#E4E8F0]">
          <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#160C28] mb-4 font-display">
              How Spinzo Fixes These Problems
            </h2>
            <div className="max-w-3xl mx-auto">
              <div className="bg-white p-6 rounded-2xl border border-[#E4E8F0] shadow-sm mb-6">
                <p className="text-zinc-700 leading-relaxed">{content.whySpinzoBetter}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                <div className="p-5 bg-white rounded-xl border border-green-100 shadow-sm">
                  <div className="text-2xl font-extrabold text-green-600">30 min</div>
                  <div className="text-xs text-zinc-500 font-semibold uppercase mt-1">Pickup</div>
                  <p className="text-xs text-zinc-600 mt-2">vs {comp.pickup || 'scheduled pickup'} for {comp.name}</p>
                </div>
                <div className="p-5 bg-white rounded-xl border border-green-100 shadow-sm">
                  <div className="text-2xl font-extrabold text-green-600">6–12 hrs</div>
                  <div className="text-xs text-zinc-500 font-semibold uppercase mt-1">Delivery</div>
                  <p className="text-xs text-zinc-600 mt-2">vs {comp.delivery} for {comp.name}</p>
                </div>
                <div className="p-5 bg-white rounded-xl border border-green-100 shadow-sm">
                  <div className="text-2xl font-extrabold text-green-600">₹85/kg</div>
                  <div className="text-xs text-zinc-500 font-semibold uppercase mt-1">Wash & Fold</div>
                  <p className="text-xs text-zinc-600 mt-2">{comp.washFoldPrice || 'Per-piece pricing'}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Visible Alternative FAQs (1:1 matched with FAQPage JSON-LD) */}
        {faqLd.mainEntity.length > 0 && (
          <section className="py-14 bg-white border-b border-zinc-200">
            <div className="max-w-3xl mx-auto px-6 md:px-8">
              <h2 className="text-2xl md:text-3xl font-bold text-[#141316] mb-6 text-center font-display">
                {comp.name} vs Spinzo FAQs
              </h2>
              <div className="space-y-4">
                {faqLd.mainEntity.map((item) => (
                  <div key={item.name} className="p-5 bg-zinc-50 rounded-lg border border-zinc-200">
                    <h3 className="font-bold text-zinc-900 text-sm mb-1.5">{item.name}</h3>
                    <p className="text-sm text-zinc-600 leading-relaxed">{item.acceptedAnswer.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Cross-Link Hub: Compare SpinZo vs Bangalore Laundry Brands */}
        <section className="py-14 bg-[#FAF8F3] border-b border-zinc-200">
          <div className="max-w-5xl mx-auto px-6 md:px-8">
            <h2 className="text-2xl font-bold text-[#160C28] mb-2 text-center font-display">
              Compare SpinZo vs Bangalore Laundry Brands
            </h2>
            <p className="text-sm text-zinc-600 text-center mb-8 max-w-2xl mx-auto">
              See full head-to-head rate cards and turnaround benchmarks or visit our{' '}
              <Link href="/laundry-charges-bangalore" className="text-[#7C3AED] font-semibold hover:underline">
                2027 Bangalore Laundry Rate Comparison
              </Link>.
            </p>
            <div className="space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] mb-3 text-center">
                  Head-to-Head Comparisons
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {COMPETITOR_SLUGS.map((slug) => (
                    <Link
                      key={`cmp-${slug}`}
                      href={`/compare/spinzo-vs-${slug}`}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-[#E4E8F0] text-xs sm:text-sm font-semibold text-[#160C28] hover:bg-[#7C3AED] hover:text-white hover:border-[#7C3AED] transition-all"
                    >
                      SpinZo vs {COMPETITORS[slug].name}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] mb-3 text-center">
                  More Bangalore Laundry Alternatives
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {ALTERNATIVE_SLUGS.filter((s) => s !== competitor).map((slug) => (
                    <Link
                      key={`alt-${slug}`}
                      href={`/alternatives/${slug}`}
                      className="px-3.5 py-1.5 rounded-full bg-[#F3EEFF] text-xs sm:text-sm font-semibold text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white transition-all"
                    >
                      {COMPETITORS[slug].name} Alternative
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <Services />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}