import type { BlogPostSummary } from '../../types/blog';
import { PostCard } from './PostCard';
import { HorizontalCarousel } from '../common/HorizontalCarousel';

interface PostListProps {
  posts: BlogPostSummary[];
  layout?: 'grid' | 'carousel';
  categories?: Array<{ id: string; nome: string }>;
}

export function PostList({
  posts,
  layout = 'grid',
  categories,
}: PostListProps) {
  const categoryMap = categories
    ? new Map(categories.map((cat) => [cat.id, cat.nome]))
    : null;

  const items = posts.map((post) => (
    <div
      key={post.id}
      className={
        layout === 'carousel'
          ? 'w-[min(85%,340px)] shrink-0 snap-start'
          : 'min-w-0'
      }
    >
      <PostCard
        post={post}
        categoryName={
          post.category_id && categoryMap
            ? categoryMap.get(post.category_id)
            : undefined
        }
      />
    </div>
  ));

  if (layout === 'carousel') {
    return (
      <HorizontalCarousel ariaLabel="Artigos do blog">
        {items}
      </HorizontalCarousel>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items}
    </div>
  );
}
