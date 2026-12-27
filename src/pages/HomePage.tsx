import { useCallback, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  useBlogCategories,
  usePosts,
  usePostsForCategoryTree,
} from '../hooks/usePosts';
import { useProducts } from '../hooks/useProducts';
import { getCategoryTreeIds } from '../lib/categoryTree';
import { formatDate } from '../lib/format';
import { Container } from '../components/ui/Container';
import { ButtonLink } from '../components/ui/Button';
import { PostList } from '../components/blog/PostList';
import { PostCard } from '../components/blog/PostCard';
import { ProductCard } from '../components/products/ProductCard';
import { SafeImage } from '../components/common/SafeImage';
import { SeoMeta } from '../components/common/SeoMeta';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { PostGridSkeleton, ProductGridSkeleton } from '../components/common/Skeletons';
import { AFFILIATE_DISCLOSURE } from '../lib/affiliate';
import { buildOrganizationSchema, buildWebsiteSchema } from '../lib/seo';
import type { BlogPostSummary } from '../types/blog';
import type { ProductNiche } from '../types/product';

const POSTS_LIMIT = 6;
const FEATURED_LIMIT = 3;
const CURATION_LIMIT = 3;
const HERO_BANNER_SRC = '/assets/hero-home-meudestino.webp';

const CURATION_TABS: Array<{ niche: ProductNiche; label: string; to: string }> = [
  { niche: 'viagens', label: 'Pacotes', to: '/pacotes-de-viagem' },
  { niche: 'veiculos', label: 'Veículos', to: '/veiculos' },
  { niche: 'equipamentos', label: 'Equipamentos', to: '/equipamentos' },
];

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const slugFromUrl = searchParams.get('category');
  const categories = useBlogCategories();

  const activeCategory = useMemo(() => {
    if (!slugFromUrl || !categories.data) return undefined;
    return categories.data.find(
      (cat) => cat.slug === slugFromUrl || cat.id === slugFromUrl,
    );
  }, [slugFromUrl, categories.data]);

  const activeSlug = activeCategory?.slug ?? null;

  const categoryIds = useMemo(
    () => getCategoryTreeIds(categories.data ?? [], activeCategory?.id ?? null),
    [activeCategory?.id, categories.data],
  );

  const filteredParams = useMemo(() => ({ limit: POSTS_LIMIT }), []);
  const featuredParams = useMemo(
    () => ({ limit: FEATURED_LIMIT, featured: true }),
    [],
  );
  const latestParams = useMemo(() => ({ limit: FEATURED_LIMIT }), []);

  const treeFilteredPosts = usePostsForCategoryTree(filteredParams, categoryIds);
  const featuredPosts = usePosts(featuredParams);
  const latestPosts = usePosts(latestParams);

  const spotlight = useMemo<BlogPostSummary[]>(() => {
    const featured = featuredPosts.data?.items ?? [];
    if (featured.length > 0) return featured.slice(0, FEATURED_LIMIT);
    return (latestPosts.data?.items ?? []).slice(0, FEATURED_LIMIT);
  }, [featuredPosts.data, latestPosts.data]);

  const spotlightLoading =
    featuredPosts.isLoading ||
    (featuredPosts.data?.items.length === 0 && latestPosts.isLoading);
  const spotlightError = featuredPosts.isError && latestPosts.isError;

  const handleSelect = useCallback(
    (slug: string | null, options?: { scrollToGuides?: boolean }) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (slug) next.set('category', slug);
          else next.delete('category');
          return next;
        },
        { replace: true, preventScrollReset: true },
      );

      if (options?.scrollToGuides && typeof document !== 'undefined') {
        const section = document.getElementById('guias-recentes');
        if (section) {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
    [setSearchParams],
  );

  const themeCategories = useMemo(
    () => (categories.data ?? []).filter((cat) => !cat.parent_id),
    [categories.data],
  );

  const homeSchemas = useMemo(
    () => [buildWebsiteSchema(), buildOrganizationSchema()],
    [],
  );

  const isFilteringTransition =
    treeFilteredPosts.isFetching && treeFilteredPosts.isPlaceholderData;

  return (
    <>
      <SeoMeta
        title="Meu Destino | Blog de viagens, roteiros e guias de destinos"
        description="Blog de viagens com roteiros práticos, guias de destinos no Brasil e no exterior e curadoria transparente de pacotes, aluguel de carros e equipamentos."
        path="/"
        jsonLd={homeSchemas}
      />

      {/* Hero editorial — LCP com prioridade máxima */}
      <section className="relative isolate overflow-hidden bg-[#06393c]">
        <img
          src={HERO_BANNER_SRC}
          alt=""
          aria-hidden="true"
          loading="eager"
          {...({ fetchpriority: 'high' } as Record<string, string>)}
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[center_35%] md:object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#042a2c]/90 via-[#06393c]/55 to-[#06393c]/15 md:bg-gradient-to-r md:from-[#042a2c]/88 md:via-[#06393c]/55 md:to-transparent"
        />

        <Container className="relative flex min-h-[440px] items-end py-12 md:min-h-[560px] md:max-h-[640px] md:items-center md:py-20">
          <div className="max-w-2xl text-left text-white">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-white">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-[#f28b35]" />
              Blog de viagens
            </p>
            <h1 className="mt-5 max-w-[16ch] text-[32px] font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-[56px]">
              Roteiros para viajar com calma e descobrir o próximo destino
            </h1>
            <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-white/90 sm:text-lg">
              Guias de destinos, histórias de estrada e dicas práticas para planejar a viagem no seu tempo.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink to="/blog" className="min-h-[48px]">
                Explorar roteiros
              </ButtonLink>
              <Link
                to="/pacotes-de-viagem"
                className="inline-flex min-h-[44px] items-center text-sm font-semibold text-white underline decoration-white/70 underline-offset-4 transition-colors hover:decoration-white"
              >
                Ver pacotes →
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Em Foco */}
      <section aria-labelledby="home-featured-posts" className="py-12 md:py-20">
        <Container>
          <div className="mb-6 flex items-end justify-between gap-4 md:mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#065f63]">
                Destaques editoriais
              </p>
              <h2
                id="home-featured-posts"
                className="mt-2 text-2xl font-bold tracking-tight text-[#065f63] sm:text-3xl"
              >
                Em Foco
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1 text-sm font-semibold text-[var(--color-primary)] transition-colors hover:text-[var(--color-primary-dark)]"
            >
              Ver todos os artigos →
            </Link>
          </div>

          {spotlightLoading ? (
            <PostGridSkeleton count={3} />
          ) : spotlightError ? (
            <ErrorState
              message="Não foi possível carregar os destaques."
              onRetry={() => {
                void featuredPosts.refetch();
                void latestPosts.refetch();
              }}
            />
          ) : spotlight.length > 0 ? (
            <Spotlight posts={spotlight} categories={categories.data ?? []} />
          ) : (
            <EmptyState title="Nenhum destaque publicado ainda" />
          )}
        </Container>
      </section>

      {/* Descubra por tema — filtra diretamente os guias na Home */}
      <section
        aria-labelledby="home-themes"
        className="border-y border-slate-200/70 bg-[var(--color-surface-teal)] py-10 md:py-14"
      >
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#065f63]">
            Navegue pelo blog
          </p>
          <h2
            id="home-themes"
            className="mt-2 text-2xl font-bold tracking-tight text-[#065f63] sm:text-3xl"
          >
            Descubra por tema
          </h2>
          <div
            role="group"
            aria-label="Descubra por tema"
            data-home-theme-chips="true"
            className="mt-6 -mx-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:overflow-visible sm:px-0"
          >
            <div className="flex min-w-max gap-2.5 sm:min-w-0 sm:flex-wrap">
              <button
                type="button"
                aria-pressed={activeSlug === null}
                data-theme-chip="all"
                onClick={() => handleSelect(null, { scrollToGuides: true })}
                className={
                  activeSlug === null
                    ? 'inline-flex h-10 shrink-0 items-center rounded-full border border-[#087e83] bg-teal-50 px-4 text-sm font-semibold text-teal-900 transition-colors'
                    : 'inline-flex h-10 shrink-0 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-[#087e83]/40 hover:bg-teal-50 hover:text-teal-900'
                }
              >
                Todos os temas
              </button>
              {themeCategories.map((cat) => {
                const isActive = activeSlug === cat.slug;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isActive}
                    data-theme-chip={cat.slug}
                    onClick={() =>
                      handleSelect(isActive ? null : cat.slug, {
                        scrollToGuides: true,
                      })
                    }
                    className={
                      isActive
                        ? 'inline-flex h-10 shrink-0 items-center rounded-full border border-[#087e83] bg-teal-50 px-4 text-sm font-semibold text-teal-900 transition-colors'
                        : 'inline-flex h-10 shrink-0 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-[#087e83]/40 hover:bg-teal-50 hover:text-teal-900'
                    }
                  >
                    {cat.nome}
                  </button>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Guias recentes */}
      <section
        id="guias-recentes"
        aria-labelledby="home-latest-posts"
        className="scroll-mt-20 py-12 md:py-20"
      >
        <Container>
          <div className="mb-6 flex items-end justify-between gap-4 md:mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#065f63]">
                Leitura recente
              </p>
              <h2
                id="home-latest-posts"
                className="mt-2 text-2xl font-bold tracking-tight text-[#065f63] sm:text-3xl"
              >
                Guias recentes
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1 text-sm font-semibold text-[var(--color-primary)] transition-colors hover:text-[var(--color-primary-dark)]"
            >
              Todos os artigos →
            </Link>
          </div>


          {activeCategory ? (
            <div
              data-home-filter-status="true"
              aria-live="polite"
              className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-teal-100 bg-teal-50/60 px-4 py-2.5 text-sm text-teal-900"
            >
              <span>
                Mostrando guias de <strong>{activeCategory.nome}</strong>
                {treeFilteredPosts.data?.meta?.total !== undefined
                  ? ` (${treeFilteredPosts.data.meta.total})`
                  : ''}
              </span>
              <button
                type="button"
                onClick={() => handleSelect(null)}
                className="font-semibold text-[#065f63] underline-offset-4 hover:underline"
              >
                Limpar filtro
              </button>
            </div>
          ) : null}

          <div
            data-home-guides-list="true"
            className={isFilteringTransition ? 'opacity-60 transition-opacity' : 'transition-opacity'}
          >
            {treeFilteredPosts.isLoading ? (
              <PostGridSkeleton count={6} />
            ) : treeFilteredPosts.isError ? (
              <ErrorState
                message="Não foi possível carregar os guias."
                onRetry={() => treeFilteredPosts.refetch()}
              />
            ) : treeFilteredPosts.data?.items.length ? (
              <PostList
                posts={treeFilteredPosts.data.items.slice(0, POSTS_LIMIT)}
                layout="grid"
                categories={categories.data ?? []}
              />
            ) : (
              <EmptyState
                title="Nenhum guia encontrado"
                description="Tente selecionar outra categoria acima."
              />
            )}
          </div>
        </Container>
      </section>

      <TravelCuration />

      {/* Sobre curto */}
      <section aria-labelledby="home-about" className="bg-[var(--color-bg-warm)] py-12 md:py-16">
        <Container>
          <div className="max-w-[68ch]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#065f63]">
              Sobre o Meu Destino
            </p>
            <h2
              id="home-about"
              className="mt-2 text-2xl font-bold tracking-tight text-[#065f63] sm:text-3xl"
            >
              Um guia independente para quem gosta de viajar
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Publicamos roteiros e histórias de viagem com olhar editorial. Quando uma recomendação ajuda a planejar, ela aparece com transparência — sem transformar o blog em vitrine.
            </p>
            <Link
              to="/sobre"
              className="mt-6 inline-flex min-h-[44px] items-center text-sm font-semibold text-[var(--color-primary)] underline-offset-4 hover:underline"
            >
              Conheça o Meu Destino →
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

function Spotlight({
  posts,
  categories,
}: {
  posts: BlogPostSummary[];
  categories: Array<{ id: string; nome: string }>;
}) {
  const [lead, ...rest] = posts;
  const side = rest.slice(0, 2);
  const categoryMap = new Map(categories.map((cat) => [cat.id, cat.nome]));
  const leadCategory = lead.category_id ? categoryMap.get(lead.category_id) : undefined;
  const leadDate = formatDate(lead.published_at ?? lead.created_at);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr] lg:gap-8">
      <article className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-colors hover:border-[#087e83]/30">
        <Link
          to={`/blog/${lead.slug}`}
          className="block overflow-hidden bg-slate-100"
          aria-label={`Ler artigo: ${lead.title}`}
        >
          <SafeImage
            src={lead.cover_image_url ?? undefined}
            alt={lead.title}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            fallbackLabel="Meu Destino"
          />
        </Link>
        <div className="flex flex-col gap-3 p-5 sm:p-6">
          {leadCategory ? (
            <span className="w-fit text-[11px] font-semibold uppercase tracking-[0.14em] text-[#065f63]">
              {leadCategory}
            </span>
          ) : null}
          <Link
            to={`/blog/${lead.slug}`}
            className="font-heading line-clamp-2 text-xl font-bold leading-snug text-[#222222] transition-colors group-hover:text-[var(--color-primary)] sm:text-2xl"
          >
            {lead.title}
          </Link>
          {lead.excerpt ? (
            <p className="line-clamp-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {lead.excerpt}
            </p>
          ) : null}
          {leadDate ? <p className="text-xs text-slate-500">{leadDate}</p> : null}
        </div>
      </article>

      <div className="flex flex-col gap-5">
        {side.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            categoryName={post.category_id ? categoryMap.get(post.category_id) : undefined}
          />
        ))}
      </div>
    </div>
  );
}

function TravelCuration() {
  const packages = useProducts({ niche: 'viagens', page: 1, limit: CURATION_LIMIT, sort: 'display_order' });
  const vehicles = useProducts({ niche: 'veiculos', page: 1, limit: CURATION_LIMIT, sort: 'display_order' });
  const gear = useProducts({ niche: 'equipamentos', page: 1, limit: CURATION_LIMIT, sort: 'display_order' });

  const byNiche = {
    viagens: packages,
    veiculos: vehicles,
    equipamentos: gear,
  } as const;

  const available = CURATION_TABS.filter((tab) => (byNiche[tab.niche].data?.items.length ?? 0) > 0);
  const loading = packages.isLoading || vehicles.isLoading || gear.isLoading;
  const [selected, setSelected] = useState<ProductNiche | null>(null);

  const activeNiche =
    (selected && available.some((tab) => tab.niche === selected) ? selected : available[0]?.niche) ??
    null;
  const activeTab = CURATION_TABS.find((tab) => tab.niche === activeNiche) ?? null;
  const activeQuery = activeNiche ? byNiche[activeNiche] : null;
  const items = (activeQuery?.data?.items ?? []).slice(0, CURATION_LIMIT);

  if (!loading && available.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="home-curation"
      data-home-curation="true"
      className="border-y border-slate-200/70 bg-[var(--color-surface-tint)] py-12 md:py-16"
    >
      <Container>
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#065f63]">
              Curadoria do editor
            </p>
            <h2
              id="home-curation"
              className="mt-2 text-2xl font-bold tracking-tight text-[#065f63] sm:text-3xl"
            >
              Essenciais de viagem
            </h2>
          </div>
          {activeTab ? (
            <Link
              to={activeTab.to}
              data-curation-all="true"
              className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-[var(--color-primary)] transition-colors hover:text-[var(--color-primary-dark)]"
            >
              Ver todos
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        {available.length > 0 ? (
          <div role="tablist" aria-label="Essenciais de viagem" className="mb-6 flex flex-wrap gap-2">
            {available.map((tab) => {
              const isActive = tab.niche === activeNiche;
              return (
                <button
                  key={tab.niche}
                  type="button"
                  role="tab"
                  id={`curation-tab-${tab.niche}`}
                  aria-selected={isActive}
                  aria-controls="curation-panel"
                  data-curation-tab={tab.niche}
                  onClick={() => setSelected(tab.niche)}
                  className={
                    isActive
                      ? 'inline-flex h-10 items-center rounded-full border border-[#087e83] bg-teal-50 px-4 text-sm font-semibold text-teal-900'
                      : 'inline-flex h-10 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-600 hover:border-[#087e83]/40 hover:text-teal-900'
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        ) : null}

        <div
          id="curation-panel"
          role="tabpanel"
          aria-labelledby={activeNiche ? `curation-tab-${activeNiche}` : undefined}
        >
          {loading ? (
            <ProductGridSkeleton count={3} />
          ) : items.length > 0 ? (
            <div
              data-curation-grid="true"
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {items.map((product) => (
                <div key={product.id} data-curation-card="true" className="min-w-0">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState title="Nenhuma seleção nesta aba" />
          )}
        </div>

        <p className="mt-5 text-xs leading-relaxed text-slate-500">{AFFILIATE_DISCLOSURE}</p>
      </Container>
    </section>
  );
}
