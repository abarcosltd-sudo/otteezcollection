import Link from 'next/link';
import { BackBar } from '@/components/navigation/BackBar';
import { BLOG_POSTS } from '@/lib/data';

export const metadata = { title: 'Journal' };

export default function BlogIndexPage() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <div>
      <BackBar title="Journal" />
      <Link
        href={`/blog/${featured.slug}`}
        className="relative mx-4 mt-3.5 block h-[130px] overflow-hidden rounded-[20px] bg-[repeating-linear-gradient(45deg,#f0dcc0,#f0dcc0_10px,#e8cda6_10px,#e8cda6_20px)] saturate-[.75] brightness-[1.05]"
      >
        <span className="absolute left-3 top-2.5 rounded-pill bg-surface px-2.5 py-1 text-[9px] font-bold uppercase text-terracotta">
          Featured
        </span>
        <span className="absolute bottom-3 left-3 right-3 font-display text-[15px]">
          {featured.title}
        </span>
      </Link>

      <p className="px-4 pb-1.5 pt-4 text-[11px] font-semibold text-muted">Latest</p>
      {rest.map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className="flex gap-2.5 border-b border-line/70 px-4 py-3"
        >
          <div className="h-16 w-[76px] flex-none rounded-[14px] bg-[repeating-linear-gradient(135deg,#f0dcc0,#f0dcc0_5px,#e8cda6_5px,#e8cda6_10px)] saturate-[.7] brightness-[1.06]" />
          <div>
            <div className="text-[9px] font-bold uppercase tracking-wide text-terracotta">
              {post.tag}
            </div>
            <div className="my-0.5 font-display text-[12.5px]">{post.title}</div>
            <div className="text-[10.5px] text-muted">{post.meta}</div>
          </div>
        </Link>
      ))}
    </div>
  );
}
