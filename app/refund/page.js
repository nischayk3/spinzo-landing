import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Refund & Garment Care Policy | Spinzo Laundry Bangalore",
  description: "Spinzo's transparent cancellation, re-wash, refund, and 2x garment protection policy for Bengaluru laundry customers.",
  alternates: { canonical: "https://spinzonow.com/refund" },
};

export default function RefundPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-6 md:px-8 space-y-6 text-zinc-700 leading-relaxed">
          <h1 className="text-3xl md:text-4xl font-bold text-[#1F0B3F] font-display">Refund &amp; Garment Care Policy</h1>
          <p className="text-sm text-zinc-500">Last updated: December 20, 2026</p>

          <h2 className="text-xl font-bold text-zinc-900 pt-2">1. Free Re-Wash / Re-Iron Guarantee</h2>
          <p className="text-sm">
            If you are unsatisfied with wash freshness, stain treatment, or steam-ironing finish, notify us within{" "}
            <strong>24 hours of delivery</strong> via the SpinZo app or by calling{" "}
            <a href="tel:+917676878832" className="text-[#994BFF] font-semibold hover:underline">+91 76768 78832</a> with
            your order ID and photos. We will arrange a complimentary pickup and re-process the garments at zero cost.
          </p>

          <h2 className="text-xl font-bold text-zinc-900 pt-2">2. Order Cancellations &amp; Refunds</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            <li>Orders cancelled before pickup are refunded 100% with zero cancellation fee.</li>
            <li>Approved online refunds (UPI / cards / Razorpay) are initiated within 24 hours and typically reflect in 3–5 business days.</li>
            <li>Spinzo Pass monthly plans have zero lock-in: you may pause or cancel anytime, and unused pickups remain usable through your active cycle or convert to Spinzo credit.</li>
          </ul>

          <h2 className="text-xl font-bold text-zinc-900 pt-2">3. Garment Damage or Missing Item Resolution</h2>
          <p className="text-sm">
            Every order is barcoded and washed in an individual drum. In the rare event of verified loss or processing
            damage reported within 24 hours of delivery, Spinzo offers compensation up to <strong>2× the service value</strong>{" "}
            of the affected item or mutually agreed resolution through our Bengaluru support team.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
