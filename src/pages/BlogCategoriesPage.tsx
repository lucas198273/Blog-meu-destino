import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ErrorState } from '../components/common/ErrorState';
import { canonicalUrl } from '../lib/seo';
import { Container } from '../components/ui/Container';
import { CategoryGridSkeleton } from '../components/common/Skeletons';
import { useBlogCategories, usePosts } from '../hooks/usePosts';
import { trackEvent } from '../lib/analytics';
import type { BlogCategory } from '../types/blog';

function BlogCategoryCard({ category }: { category: BlogCategory }) {
  const posts = usePosts({ category: category.id, page: 1, limit: 1 });
  const count = category.post_count ?? category.posts_count ?? posts.data?.meta.total;

  return (
    <Link
      to={`/blog/categoria/${category.slug}`}
      onClick={() => trackEvent('click_blog_category')}
      className="group rounded-2xl border border-slate-200/80 bg-white p-6 transition-colors hover:border-[#087e83]/30"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-heading text-lg font-bold text-slate-900 group-hover:text-[var(--color-primary)]">{category.nome}</h2>
          {category.descricao ? <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{category.descricao}</p> : null}
        </div>
        <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-[var(--color-primary)] transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </div>
      <p className="mt-5 text-sm font-medium text-slate-500">{count === undefined ? 'Explorar artigos' : `${count} ${count === 1 ? 'post' : 'posts'}`}</p>
    </Link>
  );
}

export function BlogCategoriesPage() {
  const categories = useBlogCategories();
  return (
    <>
      <Helmet>
        <title>Categorias do blog | Meu Destino</title>
        <meta name="description" content="Explore os artigos do Meu Destino por categoria." />
        <link rel="canonical" href={canonicalUrl('/blog/categorias')} />
      </Helmet>
      <section className="border-b border-slate-200/80 bg-[var(--color-bg-warm)]">
        <Container className="py-10 sm:py-14">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-primary-dark)]">Explore nossos conteúdos</p>
          <h1 className="font-heading mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Categorias do blog</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">Encontre roteiros e dicas por tema para planejar sua próxima viagem.</p>
        </Container>
      </section>
      <Container className="py-10 sm:py-14">
        {categories.isLoading ? (
          <CategoryGridSkeleton count={6} />
        ) : categories.isError ? (
          <ErrorState message="Não foi possível carregar as categorias do blog." onRetry={() => categories.refetch()} />
        ) : categories.data?.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{categories.data.map((category) => <BlogCategoryCard key={category.id} category={category} />)}</div>
        ) : (
          <p className="text-sm text-slate-500">Nenhuma categoria disponível.</p>
        )}
      </Container>
    </>
  );
}
