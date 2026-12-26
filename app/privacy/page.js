import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy | Spinzo Laundry Bangalore",
  description: "Read Spinzo's Privacy Policy covering data collection, location pickup details, payments, and order notifications across Bangalore.",
  alternates: { canonical: "https://spinzonow.com/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-6 md:px-8 space-y-6 text-zinc-700 leading-relaxed">
          <h1 className="text-3xl md:text-4xl font-bold text-[#1F0B3F] font-display">Privacy Policy</h1>
          <p className="text-sm text-zinc-500">Last updated: December 20, 2026</p>

          <p>
            Spinzo (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) operates <strong>spinzonow.com</strong>,{" "}
            <strong>spinzo.in</strong>, and the SpinZo mobile applications on Google Play and the Apple App Store. This
            Privacy Policy explains how we collect, use, and protect your personal information when you book doorstep
            laundry, wash &amp; fold, steam ironing, or related garment care services in Bengaluru.
          </p>

          <h2 className="text-xl font-bold text-zinc-900 pt-2">1. Information We Collect</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            <li>Contact details: name, phone number, and email address for pickup coordination and order updates.</li>
            <li>Pickup &amp; delivery address: building/society name, flat/room number, and location coordinates.</li>
            <li>Order details: selected services, garment weight/count, special care notes, and transaction history.</li>
            <li>Technical &amp; attribution analytics: device type, browser cookies, Google Analytics (GA4), Microsoft Clarity (anonymized session heatmaps), Google Ads, Meta Pixel, and AppsFlyer deep-link referral parameters.</li>
          </ul>

          <h2 className="text-xl font-bold text-zinc-900 pt-2">2. How We Use Your Information</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            <li>Dispatching pickup and delivery riders accurately to your doorstep or gated community.</li>
            <li>Sending real-time order weight, status, and delivery alerts via SMS and in-app push notifications.</li>
            <li>Processing payments securely via RBI-compliant payment gateways (UPI, cards, Razorpay). We do not store raw card numbers or UPI PINs.</li>
            <li>Measuring ad effectiveness and improving website, app, and delivery performance.</li>
          </ul>

          <h2 className="text-xl font-bold text-zinc-900 pt-2">3. Data Sharing &amp; Retention</h2>
          <p className="text-sm">
            We never sell your personal information to third-party data brokers. We share data only with essential service
            providers (payment processors, SMS/push notification providers, and analytics tools) under strict confidentiality.
          </p>

          <h2 className="text-xl font-bold text-zinc-900 pt-2">4. Contact &amp; Data Deletion Requests</h2>
          <p className="text-sm">
            To request access, correction, or deletion of your account data, contact our Bengaluru support desk at{" "}
            <a href="tel:+917676878832" className="text-[#994BFF] font-semibold hover:underline">+91 76768 78832</a> or
            visit our Silk Board / BTM 1st Stage facility at Gold Load Building, Basement, No. 12, Outer Ring Rd, below
            Muthoot Finance, BTM 1st Stage, Bengaluru, Karnataka 560068.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
