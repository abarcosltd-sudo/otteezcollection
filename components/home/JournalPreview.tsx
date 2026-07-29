import Link from 'next/link';
import { BLOG_POSTS } from '@/lib/data';
import { EditorialImage } from '@/components/product/ProductImage';

const TONES = ['#c67139', '#7a8a5e', '#8a4a25'];

export function JournalPreview() {
  return (
    <div className="grid gap-8 md:grid-cols-3 lg:gap-10">
      {BLOG_POSTS.map((post, i) => (
        <article key={post.slug} className="group">
          <Link href={`/blog/${post.slug}`} className="block overflow-hidden rounded-card shadow-card">
            <EditorialImage
              seed={post.slug}
              tone={TONES[i % TONES.length]}
              className="aspect-[3/2] transition-transform duration-700 ease-smooth group-hover:scale-105"
            />
          </Link>
          <div className="pt-5">
            <p className="eyebrow text-terracotta-600">{post.tag}</p>
            <h3 className="mt-3 font-display text-xl leading-snug text-ink-900">
              <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-terracotta-700">
                {post.title}
              </Link>
            </h3>
            <p className="mt-3 line-clamp-2 text-[0.9375rem] leading-relaxed text-ink-600">
              {post.excerpt}
            </p>
            <p className="mt-4 text-sm text-ink-400">{post.meta}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
