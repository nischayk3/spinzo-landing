import {
  Plus_Jakarta_Sans,
  Bricolage_Grotesque,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import { Toaster } from "sonner";
import LenisProvider from "@/components/LenisProvider";
import { TrackingScripts } from "@/components/TrackingScripts";
import { MobileAppBanner } from "@/components/MobileAppBanner";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jb-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata = {
  metadataBase: new URL("https://spinzonow.com"),
  title: {
    template: "%s",
    default: "Spinzo | 30-Min Doorstep Laundry & Steam Ironing in South Bangalore",
  },
  description:
    "Solo-drum RO-water laundry, vacuum-table steam ironing (istri), and gentle stain care across South Bangalore. 30-minute doorstep pickup, live digital weighing, and 6-hour express delivery.",
  keywords: [
    "laundry service Bangalore",
    "laundry near me",
    "laundry near me pick up and delivery",
    "online laundry service near me",
    "quick laundry near me",
    "wash and fold Bangalore",
    "dry clean alternative Bangalore",
    "laundry pickup",
    "30 minute laundry pickup",
    "laundry service BTM Layout",
    "laundry service BTM 2nd Stage",
    "laundry service HSR Layout",
    "laundry service Koramangala",
    "laundry service Kudlu",
    "laundry service JP Nagar",
    "laundry service Jayanagar",
    "shoe cleaning Bangalore",
    "steam ironing Bangalore",
    "blanket wash Bangalore",
    "ironing service near me",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Spinzo | 30-Min Doorstep Laundry & Steam Ironing in South Bangalore",
    description:
      "Washed alone in RO-softened water, weighed on a calibrated scale at your door, and delivered in 6 hours across BTM, HSR, Koramangala, Kudlu, Jayanagar & JP Nagar.",
    url: "https://spinzonow.com",
    siteName: "Spinzo",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://spinzonow.com/SpinZo.png",
        width: 512,
        height: 512,
        alt: "Spinzo Doorstep Laundry & Steam Ironing South Bangalore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Spinzo | 30-Min Doorstep Laundry & Steam Ironing in South Bangalore",
    description:
      "Solo-drum RO-water wash, commercial steam press, live doorstep weighing, and 6-hour express turnaround across South Bangalore.",
    images: ["/SpinZo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  itunes: {
    appId: "6758751814",
  },
  other: {
    "google-site-verification": "google1d9afabe7853ce9f",
    "facebook-domain-verification": "e4jol4zdwbrpnjlq7i0xzw7ump6oao",
  },
};

const siteGraphLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://spinzonow.com/#org",
      name: "Spinzo",
      alternateName: ["Spinzo Laundry", "SpinZo", "Spinzone Laundry", "Spinzo Laundry Bangalore"],
      url: "https://spinzonow.com",
      logo: {
        "@type": "ImageObject",
        url: "https://spinzonow.com/SpinZo.png",
        width: 512,
        height: 512,
      },
      image: "https://spinzonow.com/SpinZo.png",
      description:
        "Independent Bangalore-based on-demand laundry, wash and fold, commercial steam ironing (istri), and gentle stain-care house offering 30-minute doorstep pickup and 6-hour delivery across South Bangalore.",
      telephone: "+917676878832",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+917676878832",
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Kannada"],
      },
      sameAs: [
        "https://www.wikidata.org/wiki/Q141685782",
        "https://spinzo.in",
        "https://play.google.com/store/apps/details?id=com.nischayk3.Spinit",
        "https://apps.apple.com/in/app/spinzo-get-laundry-in-hours/id6758751814",
        "https://www.instagram.com/spinzolaundry/",
        "https://www.facebook.com/spinzolaundry/",
        "https://www.linkedin.com/company/spinzoofficial/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://spinzonow.com/#website",
      url: "https://spinzonow.com",
      name: "Spinzo Laundry Bangalore",
      publisher: { "@id": "https://spinzonow.com/#org" },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} ${bricolage.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/spinzo-hero-flagship-namaste-bangalore-768w.webp"
          type="image/webp"
          media="(max-width: 767px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/spinzo-hero-flagship-namaste-bangalore-1344w.webp"
          type="image/webp"
          media="(min-width: 768px)"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteGraphLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[var(--color-background)] text-[var(--color-text)]">
        <TrackingScripts />
        <LenisProvider>{children}</LenisProvider>
        <MobileAppBanner />
        <Toaster
          position="bottom-center"
          offset={76}
          toastOptions={{
            style: {
              background: "#140A26",
              color: "#FFFFFF",
              border: "1px solid rgba(16,229,178, 0.25)",
              borderRadius: "9999px",
              padding: "12px 18px",
              fontSize: "13px",
              fontWeight: 600,
            },
          }}
        />
      </body>
    </html>
  );
}
