import { SERVICES } from "@/lib/services";
import { SERVICE_LOCATIONS } from "@/lib/locations";
import { HOME_FAQS } from "@/lib/faqs";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { SocialProofStats } from "@/components/SocialProofStats";
import { Services } from "@/components/Services";
import { HowItWorks } from "@/components/HowItWorks";
import { WhySpinzo } from "@/components/WhySpinzo";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { ServiceAreasSection } from "@/components/ServiceAreasSection";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

const stripPriceText = (text = "") =>
  text
    .replace(/\s*\([^)]*₹[^)]*\)/g, "")
    .replace(/\s*[—–-]\s*[\d%+\s\w]*cheaper[^.]*/gi, "")
    .replace(/\s*from\s+₹[^\s,.]+(\s*\([^)]*\))?/gi, "")
    .replace(/\s*at\s+₹[^\s,.]+/gi, "");

const SERVICE_LIST_ITEMS = SERVICES.map((s, i) => ({
  "@type": "Service",
  position: i + 1,
  name: `${s.name} Service`,
  url: `https://spinzonow.com/services/${s.slug}`,
  description: stripPriceText(s.description),
  provider: { "@id": "https://spinzonow.com/#org" },
  areaServed: SERVICE_LOCATIONS.map((l) => ({
    "@type": "Place",
    name: `${l.name}, Bangalore`,
  })),
}));

export default function Home() {
  const areaNames =
    SERVICE_LOCATIONS.slice(0, 7)
      .map((l) => l.name)
      .join(", ") + " and surrounding South Bangalore zones";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    "@id": "https://spinzonow.com/#localbusiness",
    parentOrganization: { "@id": "https://spinzonow.com/#org" },
    name: "Spinzo Laundry",
    alternateName: [
      "Spinzo",
      "SpinZo",
      "Spinzone Laundry",
      "Spinzo Laundry Bangalore",
    ],
    image: "https://spinzonow.com/SpinZo.png",
    url: "https://spinzonow.com",
    telephone: "+917676878832",
    paymentAccepted: ["Cash", "Credit Card", "UPI", "Online Payment"],
    currenciesAccepted: "INR",
    areaServed: SERVICE_LOCATIONS.map((l) => ({
      "@type": "Place",
      name: l.name,
      address: {
        "@type": "PostalAddress",
        postalCode: l.pincode,
        addressLocality: "Bangalore",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
    })),
    geo: {
      "@type": "GeoCoordinates",
      latitude: 12.9164,
      longitude: 77.6163,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Gold Load Building, Basement, No. 12, Outer Ring Rd, below Muthoot Finance, BTM 1st Stage",
      postalCode: "560068",
      addressLocality: "Bangalore",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    description: `Solo-drum RO-water laundry, vacuum-table steam ironing (istri), and targeted stain-care service. 30-minute doorstep pickup and 6-hour express delivery across ${SERVICE_LOCATIONS.length} South Bangalore neighborhoods including ${areaNames}.`,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Spinzo Garment Care & Steam Ironing Services",
      itemListElement: SERVICES.slice(0, 6).map((s) => ({
        "@type": "Service",
        name: s.name,
        url: `https://spinzonow.com/services/${s.slug}`,
      })),
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "22:00",
      },
    ],
    sameAs: [
      "https://www.wikidata.org/wiki/Q141685782",
      "https://spinzo.in",
      "https://play.google.com/store/apps/details?id=com.nischayk3.Spinit",
      "https://apps.apple.com/in/app/spinzo-get-laundry-in-hours/id6758751814",
      "https://www.instagram.com/spinzolaundry/",
      "https://www.facebook.com/spinzolaundry/",
      "https://www.linkedin.com/company/spinzoofficial/",
    ],
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://spinzonow.com",
      },
    ],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: SERVICE_LIST_ITEMS,
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F3]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main>
        <HeroSection />
        <SocialProofStats />
        <Services />
        <HowItWorks />
        <WhySpinzo />
        <Testimonials />
        <FAQ limit={5} />
        <ServiceAreasSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
