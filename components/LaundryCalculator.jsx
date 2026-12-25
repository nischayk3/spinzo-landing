"use client";
import { useState, useMemo } from "react";
import { MapPin, Clock, Sparkles, ArrowRight, CheckCircle2, Calculator } from "lucide-react";
import { SERVICE_LOCATIONS } from "@/lib/locations";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";

const CALC_SERVICES = [
  {
    id: "wash-fold",
    name: "Wash & Fold",
    rate: 85,
    unit: "kg",
    unitLabel: "kg of clothes",
    min: 5,
    max: 15,
    defaultQty: 5,
    turnaround: "6–12 Hours",
    hint: "Min 5 kg · 1 kg ≈ 4–5 everyday garments (tees, jeans, towels)",
  },
  {
    id: "wash-iron",
    name: "Wash & Iron",
    rate: 140,
    unit: "kg",
    unitLabel: "kg of clothes",
    min: 5,
    max: 15,
    defaultQty: 5,
    turnaround: "12–24 Working Hrs",
    hint: "Min 5 kg · Best for office shirts, trousers, kurtas & formals",
  },
  {
    id: "steam-iron",
    name: "Steam Ironing (Istri)",
    rate: 10,
    unit: "pc",
    unitLabel: "pieces",
    min: 10,
    max: 40,
    defaultQty: 15,
    turnaround: "12–24 Working Hrs",
    hint: "₹10/pc (min 10 pcs) · Kurtis ₹30/pc · Sarees & Blazers ₹50/pc",
  },
  {
    id: "dry-cleaning",
    name: "Gentle Wet-Wash & Stain Care",
    rate: 200,
    unit: "kg",
    unitLabel: "kg of delicates",
    min: 5,
    max: 15,
    defaultQty: 5,
    turnaround: "24–48 Working Hrs",
    hint: "Zero harsh PERC solvents · Linen, whites, hoodies & stain care",
  },
  {
    id: "blanket-wash",
    name: "Blanket / Quilt Wash",
    rate: 299,
    unit: "item",
    unitLabel: "blankets",
    min: 1,
    max: 6,
    defaultQty: 2,
    turnaround: "24–48 Working Hrs",
    hint: "Single ₹299 · Double / Queen comforter ₹399",
  },
  {
    id: "shoe-cleaning",
    name: "Sneaker & Shoe Care",
    rate: 300,
    unit: "pair",
    unitLabel: "pairs",
    min: 1,
    max: 6,
    defaultQty: 1,
    turnaround: "24–48 Working Hrs",
    hint: "Sandals/Crocs ₹150 · Canvas & Sports Sneakers ₹300/pair",
  },
];

export const LaundryCalculator = ({ defaultArea = "koramangala" }) => {
  const [selectedAreaSlug, setSelectedAreaSlug] = useState(defaultArea);
  const [selectedServiceId, setSelectedServiceId] = useState("wash-fold");
  const [qty, setQty] = useState(5);
  const webAppUrl = useTrackedUrl(
    `https://spinzo.in/?area=${selectedAreaSlug}&service=${selectedServiceId}&qty=${qty}&coupon=SPINZO100`
  );

  const selectedArea = useMemo(
    () => SERVICE_LOCATIONS.find((l) => l.slug === selectedAreaSlug) || SERVICE_LOCATIONS[0],
    [selectedAreaSlug]
  );

  const selectedService = useMemo(
    () => CALC_SERVICES.find((s) => s.id === selectedServiceId) || CALC_SERVICES[0],
    [selectedServiceId]
  );

  const handleServiceChange = (service) => {
    setSelectedServiceId(service.id);
    setQty(service.defaultQty);
  };

  const subtotal = qty * selectedService.rate;
  const promoDiscount = subtotal >= 350 ? Math.min(300, Math.round(subtotal * 0.35)) : 0;
  const firstOrderTotal = Math.max(subtotal - promoDiscount, 0);

  return (
    <section id="calculator" className="py-12 lg:py-20 bg-[#FAF8F3]">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="rounded-[34px] bg-[#140A26] p-6 sm:p-10 lg:p-12 text-white shadow-[0_28px_64px_-16px_rgba(20,10,38,0.42)] relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#7C3AED]/30 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#10E5B2]/15 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#10E5B2] mb-2">
                  <Calculator className="w-4 h-4" />
                  INSTANT COST &amp; PICKUP ESTIMATOR
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-[-0.03em] font-display">
                  Estimate your bag in 10 seconds
                </h2>
                <p className="text-sm sm:text-base text-[#CBD5E1] mt-2">
                  Pick your South Bangalore area and load size to see your exact doorstep estimate.
                </p>
              </div>

              {/* Area Picker */}
              <div>
                <label htmlFor="spinzo-area-select" className="block font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#94A3B8] mb-2">
                  1. YOUR SOUTH BANGALORE AREA
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#10E5B2] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="spinzo-area-select"
                    value={selectedAreaSlug}
                    onChange={(e) => setSelectedAreaSlug(e.target.value)}
                    className="w-full appearance-none bg-white/10 hover:bg-white/15 border border-white/18 rounded-2xl pl-11 pr-10 py-3.5 text-sm sm:text-base font-bold text-white focus:outline-none focus:ring-2 focus:ring-[#10E5B2] transition-colors cursor-pointer"
                  >
                    {SERVICE_LOCATIONS.map((loc) => (
                      <option key={loc.slug} value={loc.slug} className="text-[#160C28] bg-white">
                        {loc.name} ({loc.pincode}) — Avg pickup {loc.pickupTime}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Service Selector */}
              <div>
                <span className="block font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#94A3B8] mb-2">
                  2. CHOOSE SERVICE
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {CALC_SERVICES.map((svc) => {
                    const active = svc.id === selectedServiceId;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => handleServiceChange(svc)}
                        className={`text-left px-4 py-3 rounded-2xl border transition-all duration-200 cursor-pointer ${
                          active
                            ? "bg-[#7C3AED] border-[#38B6FF] text-white shadow-[0_8px_20px_-4px_rgba(124,58,237,0.55)]"
                            : "bg-white/[0.05] border-white/12 text-white/90 hover:bg-white/10"
                        }`}
                      >
                        <div className="text-sm font-bold leading-snug">{svc.name}</div>
                        <div className={`font-spec text-[11px] mt-0.5 ${active ? "text-[#10E5B2]" : "text-[#94A3B8]"}`}>
                          ₹{svc.rate}/{svc.unit} · {svc.turnaround}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Slider */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="spinzo-qty-slider" className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#94A3B8]">
                    3. ESTIMATED LOAD
                  </label>
                  <span className="font-spec text-sm font-extrabold text-white bg-white/12 px-3 py-1 rounded-full tabular-nums">
                    {qty} {selectedService.unitLabel}
                  </span>
                </div>
                <input
                  id="spinzo-qty-slider"
                  type="range"
                  min={selectedService.min}
                  max={selectedService.max}
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#10E5B2]"
                />
                <div className="flex flex-wrap justify-between gap-2 text-[11px] text-[#94A3B8] mt-2">
                  <span>{selectedService.min} {selectedService.unit}</span>
                  <span className="text-[#CBD5E1]">{selectedService.hint}</span>
                  <span>{selectedService.max} {selectedService.unit}</span>
                </div>
              </div>
            </div>

            {/* Right Output Card */}
            <div className="lg:col-span-5">
              <div className="bg-white text-[#160C28] rounded-[26px] p-6 sm:p-7 shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E4E8F0]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10E5B2]" />
                    <span className="font-spec text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#064E3B]">
                      ACTIVE IN {selectedArea.name.toUpperCase()}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-spec text-[11px] font-bold text-[#7C3AED] bg-[#F3EEFF] px-2.5 py-1 rounded-full">
                    <Clock className="w-3.5 h-3.5" />
                    ~{selectedArea.pickupTime}
                  </span>
                </div>

                <div className="space-y-2.5 mb-5 text-sm">
                  <div className="flex justify-between text-[#3F4E6B]">
                    <span>
                      {selectedService.name} ({qty} {selectedService.unit})
                    </span>
                    <span className="font-bold text-[#160C28] tabular-nums">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[#3F4E6B]">
                    <span>Doorstep Pickup &amp; Delivery</span>
                    <span className="font-extrabold text-[#059669]">FREE</span>
                  </div>
                  <div className="flex justify-between text-[#3F4E6B]">
                    <span>Turnaround</span>
                    <span className="font-bold text-[#160C28]">{selectedService.turnaround}</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F3EEFF] border border-[#7C3AED]/15 p-4 mb-5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-spec text-[11px] font-bold uppercase tracking-[0.06em] text-[#3F4E6B]">
                      ESTIMATED TOTAL
                    </span>
                    <span className="text-3xl font-extrabold text-[#160C28] font-display tabular-nums">
                      ₹{subtotal}
                    </span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#7C3AED] mt-2">
                      <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#FFB324]" />
                      <span>
                        First 3 orders? Get ₹300 off (₹100 × 3) with <strong>SPINZO100</strong> (est. ₹{firstOrderTotal})
                      </span>
                    </div>
                  )}
                </div>

                <a
                  href={webAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackBookingConversion("Calculator Schedule Pickup", {
                      area: selectedArea.name,
                      service: selectedService.name,
                      estimated_total: subtotal,
                    })
                  }
                  className="spinzo-btn-primary w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full font-bold text-sm sm:text-base"
                >
                  Book Pickup in {selectedArea.name}
                  <ArrowRight className="w-4 h-4" />
                </a>

                <div className="mt-4 flex items-center justify-center gap-4 text-[11px] text-[#475569] font-semibold">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
                    Weighed live at door
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
                    Pay via UPI / Card
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
