import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import LenisProvider from "@/components/LenisProvider";
import { TrackingScripts } from "@/components/TrackingScripts";
import { MobileAppBanner } from "@/components/MobileAppBanner";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL('https://spinzonow.com'),
  title: {
    template: '%s',
    default: "Spinzo - Laundry Pickup in 30 Mins & Dry Cleaning in Bangalore",
  },
  description: "Bangalore's fastest premium laundry: 30-min doorstep pickup, 6-hr delivery. Wash & Fold ₹85/kg, Wash & Iron ₹140/kg, Steam Iron ₹18/pc & Dry Cleaning in South Bangalore.",
  keywords: ['laundry service Bangalore', 'laundry near me', 'cleaners for clothes near me', 'laundry shops near me', 'find laundry service near me', 'wash and fold Bangalore', 'dry cleaning Bangalore', 'laundry pickup', 'premium laundry Bangalore', '30 minute laundry pickup', 'laundry service BTM Layout', 'laundry service HSR Layout', 'laundry service Koramangala', 'laundry service Sarjapur Road', 'shoe cleaning Bangalore', 'steam ironing Bangalore', 'blanket wash Bangalore', 'ironing service near me'],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Spinzo - Laundry Pickup in 30 Mins & Dry Cleaning in Bangalore',
    description: "Bangalore's fastest premium laundry: 30-min doorstep pickup, 6-hr delivery. Wash & Fold ₹85/kg, Steam Ironing ₹18/pc & Dry Cleaning across South Bangalore.",
    url: 'https://spinzonow.com',
    siteName: 'Spinzo',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://spinzonow.com/SpinZo.png',
        width: 512,
        height: 512,
        alt: 'Spinzo - Premium Laundry & Dry Cleaning Bangalore',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Spinzo - Laundry Pickup in 30 Mins & Dry Cleaning in Bangalore',
    description: "Bangalore's fastest premium laundry. 30-min pickup, 6-hour delivery. Wash & Fold ₹85/kg.",
    images: ['/SpinZo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  itunes: {
    appId: '6758751814',
  },
  other: {
    'google-site-verification': 'google1d9afabe7853ce9f',
    'facebook-domain-verification': 'e4jol4zdwbrpnjlq7i0xzw7ump6oao',
  },
};

const siteGraphLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://spinzonow.com/#org",
      "name": "Spinzo",
      "alternateName": ["Spinzo Laundry", "SpinZo", "Spinzone Laundry", "Spinzo Laundry Bangalore"],
      "url": "https://spinzonow.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://spinzonow.com/SpinZo.png",
        "width": 512,
        "height": 512,
      },
      "image": "https://spinzonow.com/SpinZo.png",
      "description": "Independent Bangalore-based on-demand laundry, steam ironing (istri), and eco dry cleaning service offering 30-minute doorstep pickup and 6-hour delivery across South Bangalore.",
      "telephone": "+917676878832",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+917676878832",
        "contactType": "customer service",
        "areaServed": "IN",
        "availableLanguage": ["English", "Hindi", "Kannada"],
      },
      "sameAs": [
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
      "url": "https://spinzonow.com",
      "name": "Spinzo Laundry Bangalore",
      "publisher": { "@id": "https://spinzonow.com/#org" },
      "inLanguage": "en-IN",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} ${outfit.variable} h-full antialiased`}
    >
      <head>
        {/* iOS Smart App Banner — prompts app install/open from organic search */}
        <meta name="apple-itunes-app" content="app-id=6758751814, app-argument=https://spinzonow.com" />
        {/* WeBotApp Signal Privacy-First Analytics Tag */}
        <script
          defer
          src="https://signal.webotapp.com/tracker.js"
          data-site-id="spinzonow.com"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteGraphLd),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[var(--color-background)] text-[var(--color-text)]">
        <TrackingScripts />
        <LenisProvider>{children}</LenisProvider>
        <MobileAppBanner />
      </body>
    </html>
  );
}
