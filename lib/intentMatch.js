// 2-axis dynamic message-match helper for Google Ads paid search traffic
// Reads ?utm_term=, ?q=, ?kw=, ?area= cleanly on client without CLS or pricing leakage.

export const HERO_AREAS = [
  { slug: "btm-layout", name: "BTM Layout", eta: "25 min", shortEta: "25m", pin: "560068" },
  { slug: "hsr-layout", name: "HSR Layout", eta: "27 min", shortEta: "27m", pin: "560102" },
  { slug: "koramangala", name: "Koramangala", eta: "24 min", shortEta: "24m", pin: "560034" },
  { slug: "kudlu", name: "Kudlu", eta: "26 min", shortEta: "26m", pin: "560068" },
  { slug: "jayanagar", name: "Jayanagar", eta: "29 min", shortEta: "29m", pin: "560041" },
  { slug: "jp-nagar", name: "JP Nagar", eta: "32 min", shortEta: "32m", pin: "560078" },
  { slug: "silk-board", name: "Silk Board", eta: "18 min", shortEta: "18m", pin: "560068" },
  { slug: "bellandur", name: "Bellandur", eta: "28 min", shortEta: "28m", pin: "560103" },
];

const INTENT_RULES = [
  {
    id: "blanket",
    regex: /blanket|quilt|comforter|duvet|rajai|bedsheet|curtain/i,
    eyebrow: "HEAVY BEDDING & QUILTS · SOLO COMMERCIAL DRUM",
    subhead:
      "Deep anti-allergen RO-water wash and controlled fluff drying for comforters, quilts, rajais, and curtains. Sealed in protective storage covers with doorstep pickup in 30 minutes.",
    ctaPrefix: "Schedule Bedding Pickup",
  },
  {
    id: "ironing",
    regex: /iron|istri|press|steam/i,
    eyebrow: "COMMERCIAL STEAM PRESS · ZERO COAL-IRON SHINE",
    subhead:
      "Pressurized commercial steam ironing for office shirts, trousers, kurtas, and cotton sarees. Crisp collars, matte dark fabrics, collected from your flat door.",
    ctaPrefix: "Schedule Steam Ironing",
  },
  {
    id: "dryclean",
    regex: /dry\s?clean|blazer|jacket|coat|stain|delicate/i,
    eyebrow: "GENTLE WET-WASH & STEAM CARE · ZERO HARSH SOLVENTS",
    subhead:
      "Skip harsh dry-cleaning chemicals on everyday office wear, linen, cottons, hoodies, and washable jackets. Targeted stain care, solo-drum wash, and crisp steam finish.",
    ctaPrefix: "Schedule Delicate Care",
  },
  {
    id: "shoes",
    regex: /shoe|sneaker|boot|sandal|crocs/i,
    eyebrow: "SNEAKER & FOOTWEAR CARE · BY MATERIAL",
    subhead:
      "Hand-brushed cleaning, midsole brightening, and anti-odor sanitizing for white leather sneakers, suede, canvas, and everyday sandals. Picked up and returned to your door.",
    ctaPrefix: "Schedule Footwear Pickup",
  },
  {
    id: "express",
    regex: /express|urgent|same\s?day|6\s?hr|fast|quick/i,
    eyebrow: "SAME-DAY EXPRESS · 6 TO 8 HOUR RETURN",
    subhead:
      "Leave a bag by your door within 30 minutes. Washed alone in its own drum, humidity-dried, neatly folded, and hanging back in your wardrobe the very same day.",
    ctaPrefix: "Schedule 6-8 Hr Express",
  },
];

export const DEFAULT_INTENT = {
  id: "default",
  eyebrow: "SOUTH BENGALURU · 30-MIN DOORSTEP PICKUP",
  subhead:
    "Leave a bag by the door before coffee. Back on hangers by dinner — washed solo in soft water, steam-pressed crisp, never mixed with a stranger's.",
  ctaPrefix: "Schedule 30-Min Pickup",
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
