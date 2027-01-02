import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogContent } from "@/components/BlogContent";
import { BlogBottomCTA } from "@/components/BlogBottomCTA";
import blogPosts from "@/lib/blog-posts";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: 'Post Not Found' };

  const rawTitle = post.metaTitle || post.title;
  const title = rawTitle.length <= 75 ? rawTitle : rawTitle.slice(0, 75).replace(/\s+\S*$/, '');
  const rawDesc = post.metaDescription || post.excerpt;
  const description = rawDesc.length <= 160 ? rawDesc : rawDesc.slice(0, 160).replace(/\s+\S*$/, '');

  return {
    title,
    description,
    alternates: {
      canonical: `https://spinzonow.com/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description,
      url: `https://spinzonow.com/blog/${slug}`,
      siteName: 'Spinzo',
      locale: 'en_IN',
      type: 'article',
      publishedTime: `${post.date}T00:00:00+05:30`,
      modifiedTime: `${post.date}T00:00:00+05:30`,
      images: [
        {
          url: 'https://spinzonow.com/SpinZo.png',
          width: 512,
          height: 512,
          alt: post.title,
        },
      ],
    },
  };
}

const categoryColors = {
  'Guides': 'bg-blue-50 text-blue-700 border-blue-100',
  'Tips': 'bg-emerald-50 text-emerald-700 border-emerald-100',
  'How It Works': 'bg-amber-50 text-amber-700 border-amber-100',
  'Services': 'bg-purple-50 text-purple-700 border-purple-100',
  'Local Guide': 'bg-rose-50 text-rose-700 border-rose-100',
  'Care Guides': 'bg-cyan-50 text-cyan-700 border-cyan-100',
  'Fabric Care': 'bg-teal-50 text-teal-700 border-teal-100',
  'Home Care': 'bg-orange-50 text-orange-700 border-orange-100',
  'Lifestyle': 'bg-pink-50 text-pink-700 border-pink-100',
  'Pricing': 'bg-green-50 text-green-700 border-green-100',
};

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter(p => p.slug !== slug && p.category === post.category)
    .slice(0, 3);
  const randomRelated = blogPosts
    .filter(p => p.slug !== slug && p.category !== post.category)
    .slice(0, Math.max(0, 3 - relatedPosts.length));
  const displayRelated = [...relatedPosts, ...randomRelated].slice(0, 3);

  const isoDate = `${post.date}T00:00:00+05:30`;

  return (
    <div className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title.length > 108 ? post.title.substring(0, 105) + '...' : post.title,
            description: post.excerpt,
            image: ['https://spinzonow.com/SpinZo.png'],
            datePublished: isoDate,
            dateModified: isoDate,
            author: [{ '@type': 'Organization', name: 'Spinzo', url: 'https://spinzonow.com' }],
            publisher: {
              '@type': 'Organization',
              name: 'Spinzo',
              logo: { '@type': 'ImageObject', url: 'https://spinzonow.com/SpinZo.png' }
            },
            mainEntityOfPage: { '@type': 'WebPage', '@id': `https://spinzonow.com/blog/${slug}` }
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://spinzonow.com' },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://spinzonow.com/blog' },
              { '@type': 'ListItem', position: 3, name: post.title, item: `https://spinzonow.com/blog/${slug}` }
            ]
          })
        }}
      />
      {post.faqs && post.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: post.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.a,
                },
              })),
            }),
          }}
        />
      )}
      <Navbar />
      <main className="flex-1">
        {/* Article Header */}
        <section className="pt-32 pb-12 md:pb-16 bg-gradient-to-b from-purple-50/50 via-white to-white border-b border-zinc-100">
          <div className="max-w-3xl mx-auto px-6 md:px-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 hover:text-[#8B5CF6] transition-colors mb-6"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Back to Blog
            </Link>

            <div className="flex items-center gap-3 mb-4">
              <span className={`text-[11px] font-bold px-3 py-1.5 rounded-full border ${categoryColors[post.category] || 'bg-gray-50 text-gray-700 border-gray-200'}`}>
                {post.category}
              </span>
              <span className="text-sm text-zinc-400">{post.date}</span>
              <span className="w-1 h-1 rounded-full bg-zinc-300" />
              <span className="text-sm text-zinc-400">{post.readTime}</span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-zinc-900 mb-5 font-display leading-tight">
              {post.title}
            </h1>

            <p className="text-lg text-zinc-500 leading-relaxed max-w-2xl">
              {post.excerpt}
            </p>
          </div>
        </section>

        {/* Article Content */}
        <article className="py-14 md:py-20">
          <div className="max-w-3xl mx-auto px-6 md:px-8">
            <BlogContent blocks={post.blocks} />
          </div>
        </article>

        {/* Related Posts */}
        {displayRelated.length > 0 && displayRelated[0] && (
          <section className="py-16 bg-zinc-50/80 border-t border-zinc-100">
            <div className="max-w-6xl mx-auto px-6 md:px-8">
              <h2 className="text-2xl font-bold text-zinc-900 mb-8 font-display">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {displayRelated.filter(Boolean).map((rp) => (
                  <Link
                    key={rp.slug}
                    href={`/blog/${rp.slug}`}
                    className="group bg-white rounded-2xl border border-zinc-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 p-6"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${categoryColors[rp.category] || 'bg-gray-50 text-gray-700 border-gray-200'}`}>
                        {rp.category}
                      </span>
                      <span className="text-xs text-zinc-400">{rp.readTime}</span>
                    </div>
                    <h3 className="text-base font-bold text-zinc-900 group-hover:text-[#8B5CF6] transition-colors font-display leading-snug mb-2">
                      {rp.title}
                    </h3>
                    <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2">
                      {rp.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-16 bg-white">
          <div className="max-w-3xl mx-auto px-6 md:px-8 text-center">
            <h2 className="text-2xl font-bold text-zinc-900 mb-3 font-display">
              Ready to Try Spinzo?
            </h2>
            <p className="text-zinc-500 mb-8 max-w-xl mx-auto">
              Download the Spinzo app for free and get your first pickup in 30 minutes.
              Fresh clothes delivered within hours.
            </p>
            <BlogBottomCTA />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
