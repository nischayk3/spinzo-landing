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
    min: 2,
    max: 15,
    defaultQty: 5,
    turnaround: "6–12 Hours",
    hint: "1 kg ≈ 4–5 everyday garments (t-shirts, jeans, towels)",
  },
  {
    id: "wash-iron",
    name: "Wash & Iron",
    rate: 140,
    unit: "kg",
    unitLabel: "kg of clothes",
    min: 2,
    max: 15,
    defaultQty: 5,
    turnaround: "24–48 Hours",
    hint: "Best for office shirts, trousers, kurtas & formals",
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
    turnaround: "12–24 Working Hours",
    hint: "₹10/pc (min 10 pcs) · Kurtis ₹30/pc · Sarees & Blazers ₹50/pc",
  },
  {
    id: "dry-cleaning",
    name: "Eco Dry Cleaning",
    rate: 149,
    unit: "pc",
    unitLabel: "garments",
    min: 1,
    max: 15,
    defaultQty: 3,
    turnaround: "24–48 Hours",
    hint: "From ₹79/pc · Blazers ₹149 · Silk Sarees & Winter Jackets ₹199",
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
    turnaround: "24–48 Hours",
    hint: "Single ₹299 · Double / Queen comforter ₹399",
  },
];

export const LaundryCalculator = ({ defaultArea = "koramangala" }) => {
  const [selectedAreaSlug, setSelectedAreaSlug] = useState(defaultArea);
  const [selectedServiceId, setSelectedServiceId] = useState("wash-fold");
  const [qty, setQty] = useState(5);
  const webAppUrl = useTrackedUrl(
    `https://spinzo.in/?area=${selectedAreaSlug}&service=${selectedServiceId}&qty=${qty}`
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
    <section id="calculator" className="py-16 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#1F0B3F] via-[#2A1054] to-[#1F0B3F] p-6 sm:p-10 lg:p-12 text-white shadow-2xl shadow-purple-950/20 relative overflow-hidden">
          {/* Subtle decorative glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#994BFF]/25 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-fuchsia-500/15 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-purple-300 mb-2">
                  <Calculator className="w-4 h-4" />
                  Instant Price &amp; Pickup Estimator
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight font-display">
                  Check Your Laundry Cost &amp; Rider ETA
                </h2>
                <p className="text-sm sm:text-base text-purple-200/85 mt-2">
                  Zero surprises. Select your neighborhood and load size to see your exact doorstep estimate.
                </p>
              </div>

              {/* Area Picker */}
              <div>
                <label htmlFor="spinzo-area-select" className="block text-xs font-semibold uppercase tracking-wider text-purple-200 mb-2">
                  1. Your South Bangalore Area
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-purple-300 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="spinzo-area-select"
                    value={selectedAreaSlug}
                    onChange={(e) => setSelectedAreaSlug(e.target.value)}
                    className="w-full appearance-none bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl pl-11 pr-10 py-3.5 text-sm sm:text-base font-semibold text-white focus:outline-none focus:ring-2 focus:ring-[#B78AFF] transition-colors cursor-pointer"
                  >
                    {SERVICE_LOCATIONS.map((loc) => (
                      <option key={loc.slug} value={loc.slug} className="text-zinc-900 bg-white">
                        {loc.name} ({loc.pincode}) — Avg pickup {loc.pickupTime}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Service Selector */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-purple-200 mb-2">
                  2. Choose Service
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {CALC_SERVICES.map((svc) => {
                    const active = svc.id === selectedServiceId;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => handleServiceChange(svc)}
                        className={`text-left px-3.5 py-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                          active
                            ? "bg-[#994BFF] border-[#B78AFF] text-white shadow-lg shadow-purple-500/25"
                            : "bg-white/5 border-white/15 text-purple-100 hover:bg-white/10"
                        }`}
                      >
                        <div className="text-sm font-bold leading-snug">{svc.name}</div>
                        <div className={`text-xs mt-0.5 ${active ? "text-purple-100" : "text-purple-300"}`}>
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
                  <label htmlFor="spinzo-qty-slider" className="text-xs font-semibold uppercase tracking-wider text-purple-200">
                    3. Estimated Load
                  </label>
                  <span className="text-base font-bold text-white bg-white/15 px-3 py-1 rounded-lg tabular-nums">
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
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#B78AFF]"
                />
                <div className="flex justify-between text-[11px] text-purple-300 mt-1.5">
                  <span>{selectedService.min} {selectedService.unit}</span>
                  <span>{selectedService.hint}</span>
                  <span>{selectedService.max} {selectedService.unit}</span>
                </div>
              </div>
            </div>

            {/* Right Output Card */}
            <div className="lg:col-span-5">
              <div className="bg-white text-[#1F0B3F] rounded-2xl p-6 sm:p-7 shadow-xl">
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-purple-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      Available in {selectedArea.name}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#994BFF] bg-purple-50 px-2.5 py-1 rounded-full">
                    <Clock className="w-3.5 h-3.5" />
                    ~{selectedArea.pickupTime} pickup
                  </span>
                </div>

                <div className="space-y-2.5 mb-5">
                  <div className="flex justify-between text-sm text-zinc-600">
                    <span>
                      {selectedService.name} ({qty} {selectedService.unit})
                    </span>
                    <span className="font-semibold text-zinc-900 tabular-nums">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm text-zinc-600">
                    <span>Doorstep Pickup &amp; Delivery</span>
                    <span className="font-semibold text-emerald-600">FREE</span>
                  </div>
                  <div className="flex justify-between text-sm text-zinc-600">
                    <span>Estimated Turnaround</span>
                    <span className="font-semibold text-zinc-900">{selectedService.turnaround}</span>
                  </div>
                </div>

                <div className="rounded-xl bg-purple-50/90 border border-purple-100 p-4 mb-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-zinc-600">
                      Estimated Total
                    </span>
                    <span className="text-3xl font-extrabold text-[#1F0B3F] font-display tabular-nums">
                      ₹{subtotal}
                    </span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#994BFF] mt-2">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        New user? Save up to ₹300 with code <strong>SPINZO300</strong> (est. ₹{firstOrderTotal})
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
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#994BFF] hover:bg-[#8233EC] text-white font-bold text-sm sm:text-base shadow-lg shadow-purple-500/30 transition-all duration-200 hover:-translate-y-0.5"
                >
                  Book Pickup in {selectedArea.name}
                  <ArrowRight className="w-4 h-4" />
                </a>

                <div className="mt-4 flex items-center justify-center gap-4 text-[11px] text-zinc-500 font-medium">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Weighed live at door
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Pay via UPI / Card / Cash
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
