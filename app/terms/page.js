import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Terms of Service | Spinzo Laundry Bangalore",
  description: "Spinzo Laundry Terms of Service covering doorstep pickup, digital weighing, turnaround times, garment care scope, and payments in Bengaluru.",
  alternates: { canonical: "https://spinzonow.com/terms" },
};

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-6 md:px-8 space-y-6 text-zinc-700 leading-relaxed">
          <h1 className="text-3xl md:text-4xl font-bold text-[#1F0B3F] font-display">Terms of Service</h1>
          <p className="text-sm text-zinc-500">Last updated: December 20, 2026</p>

          <p>
            By booking a pickup through <strong>spinzonow.com</strong>, <strong>spinzo.in</strong>, or the SpinZo
            mobile app, you agree to the following service terms.
          </p>

          <h2 className="text-xl font-bold text-zinc-900 pt-2">1. Scope of Services</h2>
          <p className="text-sm">
            Spinzo provides doorstep pickup and delivery for Wash &amp; Fold, Wash &amp; Iron, Steam Ironing, Blanket/Quilt
            Wash, Shoe Cleaning, and Gentle Stain &amp; Fabric Care across our serviceable South Bengaluru neighborhoods.
            Spinzo specializes in water-based RO-softened washing and steam pressing and does not perform chemical PERC
            solvent dry cleaning on heavy bridal silks or structured wool suits.
          </p>

          <h2 className="text-xl font-bold text-zinc-900 pt-2">2. Weighing, Minimums &amp; Pricing</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            <li>Per-kg orders are weighed on a certified digital scale at pickup and confirmed before processing.</li>
            <li>Standard minimums apply (5 kg for per-kg Wash &amp; Fold / Wash &amp; Iron / Premium Care; 10 pieces for Steam Ironing), unless covered under an active Spinzo Pass plan.</li>
            <li>Promotional codes (such as SPINZO100) apply per stated eligibility criteria at checkout.</li>
          </ul>

          <h2 className="text-xl font-bold text-zinc-900 pt-2">3. Customer Garment Check</h2>
          <p className="text-sm">
            Please empty all pockets (cash, keys, pens, AirPods, tissue) and flag delicate, color-bleeding, or pre-damaged
            garments to the rider or via in-app notes prior to wash. Spinzo is not responsible for loose valuables left
            inside pockets or pre-existing fabric wear.
          </p>

          <h2 className="text-xl font-bold text-zinc-900 pt-2">4. Turnaround Times</h2>
          <p className="text-sm">
            Operating hours are 8:00 AM – 10:00 PM, 7 days a week. Estimated turnaround times (6–8 hours for Express; 12–24
            working hours for Standard Wash &amp; Fold / Steam Ironing; 24–48 hours for Blankets &amp; Shoes) may vary during
            severe Bengaluru rain or peak holidays; any delay is communicated proactively via phone or the SpinZo app.
          </p>

          <h2 className="text-xl font-bold text-zinc-900 pt-2">5. Support &amp; Governing Law</h2>
          <p className="text-sm">
            All disputes are subject to the jurisdiction of courts in Bengaluru, Karnataka. Reach support at{" "}
            <a href="tel:+917676878832" className="text-[#994BFF] font-semibold hover:underline">+91 76768 78832</a>.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
