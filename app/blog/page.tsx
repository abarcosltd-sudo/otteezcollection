import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/data';
import { PageHeader } from '@/components/ui/PageHeader';
import { EditorialImage } from '@/components/product/ProductImage';

export const metadata = {
  title: 'Journal',
  description: 'Styling notes, care guides and announcements from Otteez Collections.',
};

const TONES = ['#c67139', '#7a8a5e', '#8a4a25'];

export default function BlogIndexPage() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title="Styling notes & guides"
        description="How to wear it, how to care for it, and what's new at Otteez."
        crumbs={[{ label: 'Journal' }]}
      />

      <div className="shell py-12 lg:py-20">
        <Link
          href={`/blog/${featured.slug}`}
          className="group grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14"
        >
          <div className="overflow-hidden rounded-panel shadow-card">
            <EditorialImage
              seed={featured.slug}
              tone={TONES[0]}
              className="aspect-[3/2] transition-transform duration-700 ease-smooth group-hover:scale-105"
            />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <span className="rounded-pill bg-terracotta-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-terracotta-700">
                Featured
              </span>
              <span className="eyebrow text-ink-400">{featured.tag}</span>
            </div>
            <h2 className="mt-5 font-display text-headline leading-tight text-ink-900 transition-colors group-hover:text-terracotta-700">
              {featured.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">{featured.excerpt}</p>
            <p className="mt-6 flex items-center gap-4 text-sm text-ink-400">
              {featured.meta}
              <span className="inline-flex items-center gap-1.5 font-semibold text-terracotta-700">
                Read article
                <ArrowRight
                  size={15}
                  strokeWidth={2.5}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </span>
            </p>
          </div>
        </Link>

        <hr className="my-16 border-line lg:my-20" />

        <h2 className="eyebrow mb-10 text-ink-400">More from the journal</h2>
        <div className="grid gap-10 md:grid-cols-2 lg:gap-14">
          {rest.map((post, i) => (
            <article key={post.slug} className="group">
              <Link
                href={`/blog/${post.slug}`}
                className="block overflow-hidden rounded-card shadow-card"
              >
                <EditorialImage
                  seed={post.slug}
                  tone={TONES[(i + 1) % TONES.length]}
                  className="aspect-[3/2] transition-transform duration-700 ease-smooth group-hover:scale-105"
                />
              </Link>
              <div className="pt-6">
                <p className="eyebrow text-terracotta-600">{post.tag}</p>
                <h3 className="mt-3 font-display text-2xl leading-snug text-ink-900">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="transition-colors hover:text-terracotta-700"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 leading-relaxed text-ink-600">{post.excerpt}</p>
                <p className="mt-4 text-sm text-ink-400">{post.meta}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
