import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { usePosts } from '../../hooks/usePosts';
import { formatDate } from '../../lib/format';
import type { BlogPostSummary } from '../../types/blog';
import { SafeImage } from '../common/SafeImage';

const RECENT_LIMIT = 6;
const VISIBLE_COUNT = 5;

interface RecentPostsListProps {
  currentPostId: string;
}

export function RecentPostsList({ currentPostId }: RecentPostsListProps) {
  const params = useMemo(() => ({ limit: RECENT_LIMIT }), []);
  const posts = usePosts(params);
  const recent = useMemo<BlogPostSummary[]>(() => {
    if (!posts.data) return [];
    return posts.data.items.filter((p) => p.id !== currentPostId).slice(0, VISIBLE_COUNT);
  }, [posts.data, currentPostId]);

  if (posts.isLoading) return <RecentPostsSkeleton />;
  if (posts.isError || !posts.data) return null;
  if (recent.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
      <h2 className="font-heading border-l-4 border-[var(--color-primary)] pl-3 text-lg font-bold text-slate-900">Leia também</h2>
      <nav aria-label="Posts recentes" className="mt-4">
        <ul className="flex flex-col gap-3">
          {recent.map((post) => {
            const dateLabel = formatDate(post.published_at);
            return (
              <li key={post.id}>
                <Link to={`/blog/${post.slug}`} className="group flex items-start gap-3 rounded-xl p-1.5 transition-colors hover:bg-slate-50">
                  <SafeImage src={post.cover_image_url ?? undefined} alt={post.title} loading="lazy" decoding="async" className="h-16 w-16 shrink-0 rounded-lg object-cover" />
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="line-clamp-2 text-sm font-semibold leading-snug text-slate-800 transition-colors group-hover:text-[var(--color-primary)]">{post.title}</span>
                    {dateLabel ? <span className="text-xs text-slate-500">{dateLabel}</span> : null}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

function RecentPostsSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
      <div className="h-6 w-36 animate-pulse rounded bg-slate-200" />
      <ul className="mt-4 flex flex-col gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <li key={i} className="flex items-start gap-3">
            <div className="h-16 w-16 shrink-0 animate-pulse rounded-lg bg-slate-100" />
            <div className="flex flex-1 flex-col gap-2">
              <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
