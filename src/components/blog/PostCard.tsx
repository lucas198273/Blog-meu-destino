import { Link } from 'react-router-dom';
import type { BlogPostSummary } from '../../types/blog';
import { formatDate } from '../../lib/format';
import { Card } from '../ui/Card';
import { SafeImage } from '../common/SafeImage';

interface PostCardProps {
  post: BlogPostSummary;
  categoryName?: string;
}

export function PostCard({ post, categoryName }: PostCardProps) {
  const publishedLabel = formatDate(post.published_at ?? post.created_at);
  const excerpt = post.excerpt ? (post.excerpt.length > 140 ? `${post.excerpt.slice(0, 140).trimEnd()}…` : post.excerpt) : '';
  const metaParts = [publishedLabel, post.location?.nome].filter(Boolean);

  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-none transition-colors duration-300 hover:border-[#087e83]/30 hover:shadow-none">
      <Link
        to={`/blog/${post.slug}`}
        className="relative block overflow-hidden bg-slate-100"
        aria-label={`Ler artigo: ${post.title}`}
      >
        <SafeImage
          src={post.cover_image_url ?? undefined}
          alt={post.title}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          fallbackLabel="Meu Destino"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-2.5 p-5">
        {categoryName ? (
          <span className="w-fit text-[11px] font-semibold uppercase tracking-[0.14em] text-[#065f63]">
            {categoryName}
          </span>
        ) : null}

        <Link
          to={`/blog/${post.slug}`}
          className="font-heading line-clamp-2 text-base font-bold leading-snug text-[#222222] transition-colors group-hover:text-[var(--color-primary)] sm:text-[17px]"
        >
          {post.title}
        </Link>

        {excerpt ? (
          <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">
            {excerpt}
          </p>
        ) : null}

        {metaParts.length > 0 ? (
          <p className="mt-auto pt-1 text-xs text-slate-500">
            {metaParts.join(' · ')}
          </p>
        ) : null}
      </div>
    </Card>
  );
}
