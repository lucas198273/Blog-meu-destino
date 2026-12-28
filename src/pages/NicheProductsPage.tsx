import { useMemo } from 'react';
import { SeoMeta } from '../components/common/SeoMeta';
import { useSearchParams } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { MobileFilterDrawer } from '../components/common/MobileFilterDrawer';
import { Pagination } from '../components/common/Pagination';
import { NicheTabs } from '../components/products/NicheTabs';
import { ProductGrid } from '../components/products/ProductGrid';
import { Container } from '../components/ui/Container';
import { ProductGridSkeleton } from '../components/common/Skeletons';
import {
  useNicheProductCategories,
  useProductsForCategoryTree,
} from '../hooks/useProducts';
import { trackEvent } from '../lib/analytics';
import type { ListProductsParams, ProductNiche } from '../types/product';
import { getCategoryTreeIds } from '../lib/categoryTree';
import { buildBreadcrumbSchema } from '../lib/seo';
import { useLocations } from '../hooks/useLocations';
import { DynamicWidget } from '../components/widgets/DynamicWidget';

const PAGE_SIZE = 12;

const nicheContent: Record<
  ProductNiche,
  { title: string; description: string }
> = {
  veiculos: {
    title: 'Encontre o veículo ideal para sua viagem',
    description:
      'Compare ofertas de aluguel nas maiores locadoras através dos nossos parceiros.',
  },
  equipamentos: {
    title: 'Equipamentos essenciais para sua próxima aventura',
    description: 'Descubra malas, eletrônicos e itens de viagem em lojas parceiras.',
  },
  viagens: {
    title: 'Descubra pacotes de viagens inesquecíveis',
    description:
      'Encontre ofertas nacionais e internacionais e reserve diretamente com nossos parceiros.',
  },
};

export function NicheProductsPage({ niche }: { niche: ProductNiche }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const categories = useNicheProductCategories(niche);
  const locations = useLocations(niche !== 'equipamentos');
  const rawCategory = searchParams.get('category');
  const selectedCategory = (Array.isArray(categories.data) ? categories.data : []).find(
    (item) => item.id === rawCategory || item.slug === rawCategory,
  );
  const category = selectedCategory?.id ?? null;
  const categoryIds = useMemo(
    () => getCategoryTreeIds(categories.data ?? [], category),
    [categories.data, category],
  );
  const partner = searchParams.get('partner')?.toLowerCase() ?? '';
  const location = searchParams.get('location_slug') ?? '';
  const page = Math.max(1, Number.parseInt(searchParams.get('page') ?? '1', 10) || 1);
  const content = nicheContent[niche];
  const canonicalPath =
    niche === 'veiculos'
      ? '/veiculos'
      : niche === 'equipamentos'
        ? '/equipamentos'
        : '/pacotes-de-viagem';

  const params = useMemo<ListProductsParams>(
    () => ({
      niche,
      partner: partner || undefined,
      location_slug:
        niche === 'equipamentos' ? undefined : location || undefined,
      page,
      limit: PAGE_SIZE,
    }),
    [niche, page, partner, location],
  );
  const selectedLocationId = useMemo(
    () => (Array.isArray(locations.data) ? locations.data : []).find((item) => item.slug === location)?.id ?? null,
    [locations.data, location],
  );
  const products = useProductsForCategoryTree(params, categoryIds);
  const meta = products.data?.meta;

  function applyFilters(changes: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    next.delete('page');
    setSearchParams(next, { replace: true, preventScrollReset: true });
    const nextCategory = Object.prototype.hasOwnProperty.call(changes, 'category')
      ? changes.category
      : category;
    trackEvent('filter_products', {
      niche,
      category: nextCategory ?? '',
      page: 1,
    });
  }

  function changePage(nextPage: number) {
    setSearchParams((current) => {
      current.set('page', String(nextPage));
      return current;
    }, { preventScrollReset: true });
    trackEvent('filter_products', { niche, category: category ?? '', page: nextPage });
  }

  const filterControls = (
    <div className="space-y-5">
      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Categoria
        <select
          value={category ?? ''}
          onChange={(event) =>
            applyFilters({ category: event.currentTarget.value || null })
          }
          disabled={categories.isLoading}
          className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
        >
          <option value="">Todas as categorias</option>
          {(categories.data ?? []).map((item) => (
            <option key={item.id} value={item.id}>
              {item.nome}
            </option>
          ))}
        </select>
      </label>

      {niche !== 'equipamentos' ? (
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Localização (destino)
          <select
            value={location}
            onChange={(event) =>
              applyFilters({ location_slug: event.currentTarget.value || null })
            }
            disabled={locations.isLoading}
            className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
          >
            <option value="">
              {locations.isLoading ? 'Carregando destinos…' : 'Todos os destinos'}
            </option>
            {(locations.data ?? []).map((item) => (
              <option key={item.id} value={item.slug}>
                {item.nome}
              </option>
            ))}
          </select>
          {locations.isError ? (
            <button
              type="button"
              onClick={() => locations.refetch()}
              className="text-left text-xs text-red-700 underline"
            >
              Não foi possível carregar os destinos. Tentar novamente
            </button>
          ) : null}
        </label>
      ) : null}
    </div>
  );

  return (
    <>
      <SeoMeta
        title={
          niche === 'veiculos'
            ? 'Aluguel de Carros e Veículos para Viagem | Meu Destino'
            : niche === 'equipamentos'
              ? 'Equipamentos de Viagem e Acessórios | Meu Destino'
              : 'Pacotes de Viagens Nacionais e Internacionais | Meu Destino'
        }
        description={
          niche === 'veiculos'
            ? 'Encontre carros para alugar nas melhores locadoras do Brasil e do mundo. Compare preços de SUVs, sedans e carros econômicos com nossos parceiros.'
            : niche === 'equipamentos'
              ? 'Encontre malas, eletrônicos e itens de camping com os melhores preços. Descubra equipamentos essenciais para sua aventura nas lojas parceiras.'
              : 'Descubra pacotes de viagens, passagens e hospedagens para os melhores destinos. Encontre ofertas exclusivas em nossas agências parceiras.'
        }
        path={canonicalPath}
        jsonLd={buildBreadcrumbSchema([
          { name: 'Início', path: '/' },
          { name: content.title, path: canonicalPath },
        ])}
      />

      <section className="border-b border-slate-200/80 bg-[var(--color-bg-warm)]">
        <Container className="py-10 sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#065f63]">
            Curadoria de ofertas
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {content.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {content.description}
          </p>
        </Container>
      </section>

      <Container className="py-8 sm:py-10">
        <NicheTabs
          onChange={(nextNiche) =>
            trackEvent('filter_products', {
              niche: nextNiche,
              category: '',
              page: 1,
            })
          }
        />

        <MobileFilterDrawer title="Filtros de produtos">
          {filterControls}
        </MobileFilterDrawer>
        <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
              <p className="mb-4 text-sm font-bold text-slate-900">
                Refinar busca
              </p>
              {filterControls}
            </div>
          </aside>
          <section className="min-w-0">
        <p className="mb-5 text-sm text-slate-500" aria-live="polite">
          {meta
            ? `${meta.total} ${meta.total === 1 ? 'produto disponível' : 'produtos disponíveis'}`
            : 'Explore nossa seleção'}
        </p>

        {products.isLoading ? (
          <ProductGridSkeleton count={6} />
        ) : products.isError ? (
          <ErrorState
            message="Não foi possível carregar os produtos."
            onRetry={() => products.refetch()}
          />
        ) : products.data?.items.length ? (
          <>
            <ProductGrid products={products.data.items} />
            {meta ? (
              <Pagination
                className="mt-10"
                page={meta.page}
                totalPages={meta.totalPages}
                onChange={changePage}
              />
            ) : null}
          </>
        ) : (
          <EmptyState
            title="Nenhum produto encontrado"
            description="Experimente outra categoria ou volte em breve para conferir novas ofertas."
          />
        )}
        {niche === 'veiculos' ? (
          <DynamicWidget
            niche="aluguel-veiculos"
            locationId={selectedLocationId}
          />
        ) : null}
        {niche === 'equipamentos' ? (
          <DynamicWidget niche="equipamentos" locationId={null} />
        ) : null}
          </section>
        </div>
      </Container>
    </>
  );
}
