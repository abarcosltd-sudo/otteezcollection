import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';

type Client = SupabaseClient<Database>;

export interface BlogPostView {
  slug: string;
  title: string;
  tag: string;
  excerpt: string;
  body: string;
  /** Pre-formatted byline, e.g. "6 min read · 12 Jul". */
  meta: string;
  coverPath: string | null;
  publishedAt: string | null;
}

function formatMeta(readMinutes: number, publishedAt: string | null): string {
  if (!publishedAt) return `${readMinutes} min read`;
  const date = new Date(publishedAt).toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
  });
  return `${readMinutes} min read · ${date}`;
}

function mapPost(row: {
  slug: string;
  title: string;
  tag: string;
  excerpt: string;
  body: string;
  read_minutes: number;
  cover_path: string | null;
  published_at: string | null;
}): BlogPostView {
  return {
    slug: row.slug,
    title: row.title,
    tag: row.tag,
    excerpt: row.excerpt,
    body: row.body,
    meta: formatMeta(row.read_minutes, row.published_at),
    coverPath: row.cover_path,
    publishedAt: row.published_at,
  };
}

const POST_SELECT = 'slug, title, tag, excerpt, body, read_minutes, cover_path, published_at';

/**
 * Published posts, newest first. The RLS policy already hides unpublished
 * drafts from non-admins; the explicit filter keeps an admin's own listing
 * from showing drafts mixed into the public journal.
 */
export async function getBlogPosts(db: Client): Promise<BlogPostView[]> {
  const { data, error } = await db
    .from('blog_posts')
    .select(POST_SELECT)
    .not('published_at', 'is', null)
    .lte('published_at', new Date().toISOString())
    .order('published_at', { ascending: false });

  if (error) throw new Error(`getBlogPosts: ${error.message}`);
  return (data ?? []).map(mapPost);
}

export async function getBlogPostBySlug(db: Client, slug: string): Promise<BlogPostView | null> {
  const { data, error } = await db
    .from('blog_posts')
    .select(POST_SELECT)
    .eq('slug', slug)
    .maybeSingle();

  if (error) throw new Error(`getBlogPostBySlug: ${error.message}`);
  return data ? mapPost(data) : null;
}

// ---------------------------------------------------------------------------
// Capture forms
// ---------------------------------------------------------------------------

/**
 * Newsletter signup. A repeat address is not an error to the visitor — the
 * unique index rejects it and we report success either way, which also avoids
 * leaking whether an address is already subscribed.
 */
export async function subscribeToNewsletter(db: Client, email: string): Promise<void> {
  const { error } = await db.from('newsletter_subscribers').insert({ email: email.trim() });

  // 23505 = unique_violation.
  if (error && error.code !== '23505') {
    throw new Error(`subscribeToNewsletter: ${error.message}`);
  }
}

export async function sendContactMessage(
  db: Client,
  input: { name: string; email: string; message: string }
): Promise<void> {
  const { error } = await db.from('contact_messages').insert({
    name: input.name.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
  });

  if (error) throw new Error(`sendContactMessage: ${error.message}`);
}
