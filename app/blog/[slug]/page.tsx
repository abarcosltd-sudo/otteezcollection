import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/data';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { EditorialImage } from '@/components/product/ProductImage';
import { NewsletterForm } from '@/components/shared/NewsletterForm';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { type: 'article', title: post.title, description: post.excerpt },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const more = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <div className="border-b border-line">
        <div className="shell py-5">
          <Breadcrumbs items={[{ label: 'Journal', href: '/blog' }, { label: post.title }]} />
        </div>
      </div>

      <article className="shell py-12 lg:py-16">
        <header className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-terracotta-600">{post.tag}</p>
          <h1 className="mt-5 font-display text-headline text-ink-900">{post.title}</h1>
          <p className="mt-5 text-ink-500">{post.meta}</p>
        </header>

        <EditorialImage
          seed={post.slug}
          tone="#c67139"
          className="mx-auto mt-12 aspect-[16/9] max-w-4xl rounded-panel shadow-panel"
        />

        <div className="prose-otteez mx-auto mt-14 max-w-prose">
          <p>{post.excerpt}</p>
          <p>{post.body}</p>
          <p>
            Have a question about anything in this piece? Our team is happy to talk it through —
            reach us on WhatsApp or send a message from the contact page.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-prose rounded-panel bg-surface p-8 text-center shadow-card">
          <h2 className="font-display text-title text-ink-900">Enjoyed this?</h2>
          <p className="mt-3 text-ink-600">
            Get styling notes and new arrivals in your inbox. No spam, unsubscribe any time.
          </p>
          <div className="mx-auto mt-6 max-w-sm">
            <NewsletterForm />
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="shell pb-20 lg:pb-28">
          <hr className="mb-14 border-line" />
          <h2 className="eyebrow mb-10 text-ink-400">Keep reading</h2>
          <div className="grid gap-10 md:grid-cols-2 lg:gap-14">
            {more.map((p, i) => (
              <article key={p.slug} className="group">
                <Link href={`/blog/${p.slug}`} className="block overflow-hidden rounded-card shadow-card">
                  <EditorialImage
                    seed={p.slug}
                    tone={i === 0 ? '#7a8a5e' : '#8a4a25'}
                    className="aspect-[3/2] transition-transform duration-700 ease-smooth group-hover:scale-105"
                  />
                </Link>
                <div className="pt-6">
                  <p className="eyebrow text-terracotta-600">{p.tag}</p>
                  <h3 className="mt-3 font-display text-2xl leading-snug text-ink-900">
                    <Link href={`/blog/${p.slug}`} className="transition-colors hover:text-terracotta-700">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-700">
                    Read article
                    <ArrowRight
                      size={15}
                      strokeWidth={2.5}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
