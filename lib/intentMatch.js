// 2-axis dynamic message-match helper for Google Ads paid search traffic
// Reads ?utm_term=, ?q=, ?kw=, ?area= cleanly on client without CLS or pricing leakage.

export const HERO_AREAS = [
  { slug: "koramangala", name: "Koramangala", eta: "24 min", shortEta: "24m" },
  { slug: "btm-layout", name: "BTM Layout", eta: "25 min", shortEta: "25m" },
  { slug: "hsr-layout", name: "HSR Layout", eta: "27 min", shortEta: "27m" },
  { slug: "silk-board", name: "Silk Board", eta: "18 min", shortEta: "18m" },
  { slug: "jayanagar", name: "Jayanagar", eta: "29 min", shortEta: "29m" },
  { slug: "jp-nagar", name: "JP Nagar", eta: "32 min", shortEta: "32m" },
  { slug: "bellandur", name: "Bellandur", eta: "28 min", shortEta: "28m" },
];

const INTENT_RULES = [
  {
    id: "blanket",
    regex: /blanket|quilt|comforter|duvet|rajai|bedsheet|curtain/i,
    eyebrow: "Heavy Blanket & Quilt Wash · 30-Min Pickup",
    subhead:
      "Commercial drum deep wash & anti-allergen fluff drying for blankets and quilts — zero mixing, free doorstep pickup.",
    ctaPrefix: "Book Blanket Pickup",
  },
  {
    id: "ironing",
    regex: /iron|istri|press|steam/i,
    eyebrow: "Crisp Steam Ironing (Istri) · Zero Burn Risk",
    subhead:
      "Commercial steam press for office shirts, kurtas & sarees — crisp collars, zero coal-iron shine, doorstep pickup in 30 mins.",
    ctaPrefix: "Book Steam Iron",
  },
  {
    id: "dryclean",
    regex: /dry\s?clean|suit|saree|blazer|lehenga|silk|jacket|coat/i,
    eyebrow: "Premium Fabric Care · 2× Garment Protection",
    subhead:
      "Dedicated individual care for tailored suits, silks, winter coats & delicates — inspected piece by piece, zero mixing.",
    ctaPrefix: "Book Premium Care",
  },
  {
    id: "shoes",
    regex: /shoe|sneaker|boot|sandal|crocs/i,
    eyebrow: "Sneaker & Shoe Spa · 30-Min Pickup",
    subhead:
      "Material-safe deep cleaning, sole brightening & deodorizing for sneakers, canvas, sandals & suede — picked up from your door.",
    ctaPrefix: "Book Shoe Clean",
  },
  {
    id: "express",
    regex: /express|urgent|same\s?day|6\s?hr|fast/i,
    eyebrow: "Express 6–8 Hr Laundry · 30-Min Pickup",
    subhead:
      "Need clothes today? Rider at your door in 30 mins, solo RO-water wash, delivered crisp & folded in 6–8 hours guaranteed.",
    ctaPrefix: "Book 6–8 Hr Express",
  },
];

export const DEFAULT_INTENT = {
  id: "default",
  eyebrow: "South Bangalore · 30-Min Pickup",
  subhead:
    "Washed in RO-softened water, never with strangers. Weighed live at your door — back in 6–8 hrs Express or 12–24 working hrs.",
  ctaPrefix: "Schedule Pickup",
};

export function resolveHeroContext(searchString = "") {
  if (!searchString) {
    return { intent: DEFAULT_INTENT, areaSlug: null };
  }

  const params = new URLSearchParams(searchString);
  const rawQuery = [
    params.get("utm_term"),
    params.get("q"),
    params.get("kw"),
    params.get("service"),
    params.get("utm_campaign"),
  ]
    .filter(Boolean)
    .join(" ");

  const explicitArea = (params.get("area") || "").toLowerCase().trim();
  let matchedArea = HERO_AREAS.find((a) => a.slug === explicitArea)?.slug || null;

  if (!matchedArea && rawQuery) {
    const qLower = rawQuery.toLowerCase();
    for (const area of HERO_AREAS) {
      const token = area.name.toLowerCase().split(" ")[0];
      if (qLower.includes(area.slug) || qLower.includes(token)) {
        matchedArea = area.slug;
        break;
      }
    }
  }

  const intent =
    INTENT_RULES.find((rule) => rule.regex.test(rawQuery)) || DEFAULT_INTENT;

  return { intent, areaSlug: matchedArea };
}
