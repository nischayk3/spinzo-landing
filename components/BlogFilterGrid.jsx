"use client";
import { useState } from "react";
import Link from "next/link";

export function BlogFilterGrid({ posts }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];

  const filtered =
    selectedCategory === "All"
      ? posts
      : posts.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Working Interactive Topic Filters */}
      <div className="mb-8 pb-5 border-b border-[#E4E8F0]">
        <span className="font-spec text-[11px] font-bold uppercase tracking-[0.08em] text-[#64748B] block mb-3">
          FILTER BY TOPIC ({filtered.length} ARTICLES)
        </span>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                  active
                    ? "bg-[#0F52FF] text-white shadow-sm"
                    : "bg-white border border-[#E4E8F0] text-[#3F4E6B] hover:border-[#0F52FF] hover:text-[#0F52FF]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial Article Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group spinzo-card spinzo-card-hover rounded-[26px] flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-[#E4E8F0] font-spec text-[10.5px] uppercase tracking-[0.08em]">
                <span className="font-bold text-[#0F52FF] bg-[#EDF5FF] px-2.5 py-0.5 rounded-full">{post.category}</span>
                <span className="text-[#64748B]">{post.readTime}</span>
              </div>
              <h2 className="text-lg font-extrabold text-[#08142C] group-hover:text-[#0F52FF] transition-colors font-display leading-snug mb-2.5">
                {post.title}
              </h2>
              <p className="text-sm text-[#3F4E6B] leading-relaxed line-clamp-3 mb-5">
                {post.excerpt}
              </p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#E4E8F0] font-spec text-[11px] text-[#64748B]">
              <span>{post.date}</span>
              <span className="font-bold text-[#08142C] group-hover:text-[#0F52FF]">
                READ GUIDE →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
