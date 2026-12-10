"use client";
import { ArrowRight, Clock, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useTrackedUrl } from "@/lib/useTrackedUrl";
import { trackBookingConversion } from "@/lib/deviceRouting";

const editorialServices = [
  {
    slug: "wash-and-fold",
    title: "Wash & Fold",
    tag: "EXPRESS 6–8 HRS",
    isExpress: true,
    benefit: "Washed separately, tumble dried & hotel-folded for effortless everyday wear.",
    image: "/images/services/wash-and-fold.jpg",
    alt: "Freshly laundered and neatly folded cotton clothes and towels by Spinzo Wash and Fold",
  },
  {
    slug: "wash-and-iron",
    title: "Wash & Iron",
    tag: "12–24 WORKING HRS",
    isExpress: false,
    benefit: "Deep individual wash finished with commercial steam pressing for crisp formals.",
    image: "/images/services/wash-and-iron.jpg",
    alt: "Crisp steam-pressed formal shirts hanging neatly from Spinzo Wash and Iron service",
  },
  {
    slug: "steam-ironing",
    title: "Steam Ironing",
    tag: "12–24 WORKING HRS",
    isExpress: false,
    benefit: "Zero coal-iron shine or burn risk. Crisp collars & pleats delivered to your door.",
    image: "https://images.unsplash.com/photo-1489274495757-95c7c837b101?auto=format&fit=crop&q=80&w=800",
    alt: "Professional steam ironing and pressing for shirts, kurtas, and sarees in Bangalore",
  },
  {
    slug: "premium-laundry",
    title: "Premium Care",
    tag: "24–48 WORKING HRS",
    isExpress: false,
    benefit: "Whites, silks, tailored blazers & delicates processed individually with hotel-grade finish.",
    image: "/images/services/dry-cleaning.jpg",
    alt: "Premium garment care for whites, tailored blazers, and delicate silk fabrics by Spinzo",
  },
  {
    slug: "blanket-wash",
    title: "Blanket & Quilt Wash",
    tag: "24–48 WORKING HRS",
    isExpress: false,
    benefit: "Commercial drum deep cleaning & anti-allergen fluff drying for heavy quilts and rajais.",
    image: "/blanket-wash.png",
    alt: "Deep cleaned and fluff-dried blankets, quilts, and comforters by Spinzo",
  },
  {
    slug: "shoe-cleaning",
    title: "Shoe & Sneaker Clean",
    tag: "24–48 WORKING HRS",
    isExpress: false,
    benefit: "Material-safe restoration & deodorizing for sneakers, canvas, sandals, and suede.",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800",
    alt: "Restored clean sneakers and footwear from Spinzo Shoe Cleaning service Bangalore",
  },
];

const specialtyLinks = [
  { label: "Winter Jacket Dry Cleaning", href: "/services/jacket-dry-cleaning" },
  { label: "Saree Roll Press (Charak)", href: "/services/saree-dry-cleaning" },
  { label: "Express 6–8 Hr Laundry", href: "/services/express-laundry" },
  { label: "Curtain Cleaning", href: "/services/curtain-cleaning" },
  { label: "Sofa Cleaning", href: "/services/sofa-cleaning" },
];

export const Services = () => {
  const webAppBase = useTrackedUrl("https://spinzo.in/");

  return (
    <section id="services" className="py-16 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#994BFF] mb-2.5 block">
              Crafted Garment Care
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1F0B3F] font-display">
              Every Fabric Treated Like Your Favorite.
            </h2>
          </div>
          <p className="text-sm text-zinc-500 md:hidden">
            Swipe to explore all services →
          </p>
          <Link
            href="/services"
            className="hidden md:inline-flex items-center gap-1.5 text-sm font-bold text-[#994BFF] hover:text-[#7A28E0] transition-colors shrink-0"
          >
            Explore all 12 services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile: Horizontal Snap Carousel | Desktop: 3-Column Editorial Visual Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-5 px-5 pb-4 no-scrollbar md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:mx-0 md:px-0 md:pb-0 md:overflow-visible">
          {editorialServices.map((service) => (
            <article
              key={service.slug}
              className="group relative snap-start shrink-0 w-[82vw] sm:w-[360px] md:w-auto rounded-3xl overflow-hidden bg-[#120624] aspect-[4/5] sm:aspect-[4/4.3] shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-end"
            >
              {/* Full-Bleed Studio Photograph */}
              <Image
                src={service.image}
                alt={service.alt}
                fill
                sizes="(max-width: 768px) 82vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Editorial Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#120624] via-[#120624]/55 to-transparent" />

              {/* Top Tag */}
              <div className="absolute top-4 left-4 z-10">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider backdrop-blur-md ${
                    service.isExpress
                      ? "bg-[#994BFF] text-white shadow-md shadow-purple-900/40"
                      : "bg-black/45 text-white border border-white/20"
                  }`}
                >
                  {service.isExpress ? <Zap className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                  {service.tag}
                </span>
              </div>

              {/* Bottom Editorial Content */}
              <div className="relative z-10 p-6 text-white">
                <h3 className="text-2xl font-bold font-display mb-1.5 tracking-tight">
                  <Link href={`/services/${service.slug}`} className="hover:text-[#C89BFF] transition-colors">
                    {service.title}
                  </Link>
                </h3>
                <p className="text-sm text-purple-100/85 leading-relaxed mb-5 line-clamp-2">
                  {service.benefit}
                </p>
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/15">
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-xs font-semibold text-purple-200 hover:text-white transition-colors"
                  >
                    Learn more
                  </Link>
                  <a
                    href={`${webAppBase}${webAppBase.includes("?") ? "&" : "?"}service=${service.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackBookingConversion(`Editorial Service - ${service.title}`)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#1F0B3F] hover:bg-purple-50 text-xs font-bold transition-colors"
                  >
                    Book Pickup
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Clean Specialty Care Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {specialtyLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-4 py-2 rounded-full bg-[#F7F3FF] border border-purple-100 text-xs font-semibold text-[#1F0B3F] hover:border-[#994BFF] hover:text-[#994BFF] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
