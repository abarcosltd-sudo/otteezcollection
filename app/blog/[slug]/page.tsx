import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { BackBar } from '@/components/navigation/BackBar';
import { BLOG_POSTS } from '@/lib/data';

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
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div>
      <BackBar title="Journal" fallbackHref="/blog" />
      <div className="mx-4 mt-3.5 h-[150px] rounded-[20px] bg-[repeating-linear-gradient(45deg,#f0dcc0,#f0dcc0_10px,#e8cda6_10px,#e8cda6_20px)] saturate-[.75] brightness-[1.05]" />
      <div className="px-4 py-4">
        <p className="text-[9px] font-bold uppercase tracking-wide text-terracotta">{post.tag}</p>
        <h1 className="my-2 font-display text-[19px]">{post.title}</h1>
        <p className="mb-4 text-[10.5px] text-muted">{post.meta}</p>
        <p className="text-[12.5px] leading-relaxed">{post.body}</p>
      </div>
    </div>
  );
}
