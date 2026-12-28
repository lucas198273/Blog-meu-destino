import { useMemo } from 'react';
import { SeoMeta } from '../components/common/SeoMeta';
import { Link, useSearchParams } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { Pagination } from '../components/common/Pagination';
import { PostList } from '../components/blog/PostList';
import { DestinationFilters } from '../components/products/DestinationFilters';
import { NicheTabs } from '../components/products/NicheTabs';
import { ProductGrid } from '../components/products/ProductGrid';
import { Container } from '../components/ui/Container';
import { PostGridSkeleton, ProductGridSkeleton } from '../components/common/Skeletons';
import { usePosts } from '../hooks/usePosts';
import {
  useNicheProductCategories,
  useProductsForCategoryTree,
} from '../hooks/useProducts';
import type { ListProductsParams } from '../types/product';
import { getCategoryTreeIds } from '../lib/categoryTree';
import { buildBreadcrumbSchema } from '../lib/seo';
import { DynamicWidget } from '../components/widgets/DynamicWidget';
import { useLocations } from '../hooks/useLocations';

const PAGE_SIZE = 12;

export function TravelPackagesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categories = useNicheProductCategories('viagens');
  const rawCategory = searchParams.get('category');
  const selectedCategory = categories.data?.find(
    (item) => item.slug === rawCategory || item.id === rawCategory,
  );
  const category = selectedCategory?.slug ?? null;
  const categoryIds = useMemo(
    () => getCategoryTreeIds(categories.data ?? [], selectedCategory?.id ?? null),
    [categories.data, selectedCategory?.id],
  );
  const partner = searchParams.get('partner')?.toLowerCase() ?? '';
  const location = searchParams.get('location_slug') ?? '';
  const page = Math.max(1, Number.parseInt(searchParams.get('page') ?? '1', 10) || 1);

  const posts = usePosts({ limit: 3 });
  const params = useMemo<ListProductsParams>(
    () => ({
      niche: 'viagens',
      partner: partner || undefined,
      location_slug: location || undefined,
      page,
      limit: PAGE_SIZE,
      sort: 'display_order',
    }),
    [partner, page, location],
  );
  const packages = useProductsForCategoryTree(params, categoryIds);
  // Widget de afiliado: o filtro trabalha com slug, /api/widgets/resolve espera o UUID.
  const locations = useLocations();
  const selectedLocationId =
    (Array.isArray(locations.data) ? locations.data : []).find((item) => item.slug === location)?.id ?? null;
  const meta = packages.data?.meta;

  function updateParams(changes: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    next.delete('page');
    setSearchParams(next, { replace: true, preventScrollReset: true });
  }

  const activeCount =
    Number(Boolean(category)) + Number(Boolean(partner)) + Number(Boolean(location));

  return (
    <>
      <SeoMeta
        title="Pacotes de Viagens Nacionais e Internacionais | Meu Destino"
        description="Descubra pacotes de viagens, passagens e hospedagens para os melhores destinos. Encontre ofertas exclusivas em nossas agências parceiras."
        path="/pacotes-de-viagem"
        jsonLd={buildBreadcrumbSchema([
          { name: 'Início', path: '/' },
          { name: 'Pacotes de Viagem', path: '/pacotes-de-viagem' },
        ])}
      />

      <section className="border-b border-slate-200/80 bg-[var(--color-bg-warm)]">
        <Container className="py-10 sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#065f63]">
            Pacotes para sua próxima aventura
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Descubra pacotes de viagens inesquecíveis
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Encontre as melhores ofertas nacionais e internacionais e reserve diretamente com nossos parceiros.
          </p>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        <NicheTabs />

        <section aria-labelledby="packages-heading">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#065f63]">
              Sua próxima viagem começa aqui
            </p>
            <h2
              id="packages-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              Pacotes e passagens em destaque
            </h2>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          <DestinationFilters
            pageType="destination"
            partner={partner}
            category={category}
            location={location}
            categories={categories.data ?? []}
            categoriesLoading={categories.isLoading}
            activeCount={activeCount}
            onPartnerChange={(value) => updateParams({ partner: value || null })}
            onCategoryChange={(value) => updateParams({ category: value })}
            onLocationChange={(value) =>
              updateParams({ location_slug: value || null })
            }
            onClear={() =>
              setSearchParams({}, { replace: true, preventScrollReset: true })
            }
            className="lg:mb-0"
          />

          <div className="min-w-0">
          <p className="mb-5 text-sm text-slate-500" aria-live="polite">
            {meta
              ? `${meta.total} ${meta.total === 1 ? 'pacote disponível' : 'pacotes disponíveis'}`
              : 'Seleção de ofertas para sua próxima viagem'}
          </p>

          {packages.isLoading ? (
            <ProductGridSkeleton count={6} />
          ) : packages.isError ? (
            <ErrorState
              message="Não foi possível carregar os pacotes."
              onRetry={() => packages.refetch()}
            />
          ) : packages.data?.items.length ? (
            <>
              <ProductGrid
                products={packages.data.items}
              />
              {meta ? (
                <Pagination
                  className="mt-10"
                  page={meta.page}
                  totalPages={meta.totalPages}
                  onChange={(nextPage) =>
                    setSearchParams((current) => {
                      current.set('page', String(nextPage));
                      return current;
                    }, { preventScrollReset: true })
                  }
                />
              ) : null}
            </>
          ) : (
            <EmptyState
              title="Nenhum pacote encontrado"
              description="Confira outra região ou volte em breve para novas ofertas."
            />
          )}
          <DynamicWidget niche="pacotes-viagem" locationId={selectedLocationId} />
          </div>
          </div>
        </section>

        <section aria-labelledby="guides-heading" className="mt-14 sm:mt-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">
                Inspire-se
              </p>
              <h2
                id="guides-heading"
                className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                Guias e inspirações
              </h2>
            </div>
            <Link
              to="/blog"
              className="text-sm font-semibold text-teal-800 underline-offset-4 hover:underline"
            >
              Ver todos os guias
            </Link>
          </div>

          {posts.isLoading ? (
            <PostGridSkeleton count={3} />
          ) : posts.isError ? (
            <ErrorState
              message="Não foi possível carregar os guias de viagem."
              onRetry={() => posts.refetch()}
            />
          ) : posts.data?.items.length ? (
            <PostList posts={posts.data.items} layout="carousel" />
          ) : (
            <EmptyState
              title="Novos guias em breve"
              description="Enquanto isso, explore nossos pacotes em destaque."
            />
          )}
        </section>
      </Container>
    </>
  );
}
