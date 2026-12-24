import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FinalCTA } from "@/components/FinalCTA";
import { BlogFilterGrid } from "@/components/BlogFilterGrid";
import blogPosts from "@/lib/blog-posts";

export const metadata = {
  title: "Fabric Care, Hard-Water & Stain Removal Guides | Spinzo Bengaluru",
  description:
    "Textile chemistry, Bangalore hard-water laundry solutions, emergency Indian stain protocols, and dry-clean vs wet-wash guides from Spinzo South Bangalore.",
  alternates: {
    canonical: "https://spinzonow.com/blog",
  },
  openGraph: {
    title: "Fabric Care, Hard-Water & Stain Removal Guides | Spinzo Bengaluru",
    description:
      "Practical guides on Bangalore borewell hard water, filter coffee and haldi stain removal, steam pressing, and garment care.",
    url: "https://spinzonow.com/blog",
    siteName: "Spinzo",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://spinzonow.com/SpinZo.png",
        width: 512,
        height: 512,
        alt: "Spinzo Fabric Care & Stain Guides",
      },
    ],
  },
};

export default function BlogPage() {
  const featured = blogPosts[0];

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F3] text-[#160C28]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://spinzonow.com" },
              { "@type": "ListItem", position: 2, name: "Guides", item: "https://spinzonow.com/blog" },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Fabric Care, Hard-Water & Stain Removal Guides | Spinzo",
            description:
              "Practical guides on Bangalore hard-water laundry, emergency stain removal, and steam pressing.",
            url: "https://spinzonow.com/blog",
            isPartOf: { "@type": "WebSite", name: "Spinzo", url: "https://spinzonow.com" },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main className="flex-1 pt-10 pb-16">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-3xl pb-8 mb-10 border-b border-[#E4E8F0]">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3EEFF] text-[#7C3AED] font-spec text-[11px] font-bold uppercase tracking-[0.08em] mb-4">
              SPINZO GARMENT CARE JOURNAL
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.03] text-[#160C28] mb-4 font-display">
              Fabric care, stain &amp;{" "}
              <em className="font-editorial font-normal italic text-[#7C3AED]">
                Bangalore
              </em>{" "}
              water guides.
            </h1>
            <p className="text-base sm:text-lg text-[#3F4E6B] leading-relaxed">
              Practical textile notes written for Bangalore apartments, gated communities, and PGs: solving borewell hard-water greying, monsoon drying odor, coal-iron shine marks, and everyday food stains.
            </p>
          </div>

          {/* Flagship Featured Study */}
          {featured && (
            <div className="mb-12 rounded-[30px] bg-[#140A26] text-white p-7 sm:p-10 shadow-[0_24px_56px_-12px_rgba(20,10,38,0.38)]">
              <div className="flex flex-wrap items-center gap-3 mb-4 font-spec text-[11px] uppercase tracking-[0.08em]">
                <span className="px-3 py-1 bg-[#10E5B2] text-[#064E3B] font-extrabold rounded-full">
                  FEATURED GUIDE
                </span>
                <span className="text-[#10E5B2] font-bold">{featured.category}</span>
                <span className="text-[#94A3B8]">· {featured.date} · {featured.readTime}</span>
              </div>
              <Link href={`/blog/${featured.slug}`} className="block group">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-[#10E5B2] transition-colors font-display mb-3 tracking-[-0.025em]">
                  {featured.title}
                </h2>
                <p className="text-[#CBD5E1] leading-relaxed max-w-3xl mb-5 text-sm sm:text-base">
                  {featured.excerpt}
                </p>
                <span className="inline-flex items-center gap-1.5 font-spec text-xs font-bold uppercase tracking-[0.08em] text-[#FFB324] group-hover:text-[#10E5B2] transition-colors">
                  Read Full Guide →
                </span>
              </Link>
            </div>
          )}

          <BlogFilterGrid posts={blogPosts.slice(1)} />
        </div>
      </main>
      <FinalCTA />
      <Footer />
    </div>
  );
}
