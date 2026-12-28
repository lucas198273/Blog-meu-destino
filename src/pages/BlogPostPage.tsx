import { useEffect, useState } from 'react';
import { SeoMeta } from '../components/common/SeoMeta';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Car,
  Check,
  ChevronRight,
  Clock,
  Luggage,
  Plane,
  Share2,
} from 'lucide-react';
import { useBlogCategories, usePost } from '../hooks/usePosts';
import { formatDate } from '../lib/format';
import { Container } from '../components/ui/Container';
import { ErrorState } from '../components/common/ErrorState';
import { PostDetailSkeleton } from '../components/common/Skeletons';
import { SafeImage } from '../components/common/SafeImage';
import {
  CategorySidebarList,
  CategorySidebarListSkeleton,
} from '../components/blog/CategorySidebarList';
import { RecentPostsList } from '../components/blog/RecentPostsList';
import { RelatedProductsSection } from '../components/blog/RelatedProductsSection';
import { buildBlogPostingSchema, buildBreadcrumbSchema } from '../lib/seo';
import { LocationBadge } from '../components/common/LocationBadge';
import { DynamicWidget } from '../components/widgets/DynamicWidget';
import { resolvePostWidgetNiche } from '../lib/postWidgetNiche';

/** Estima tempo de leitura a partir do HTML do conteúdo (200 wpm). */
function estimateReadingMinutes(html: string): number {
  const text = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = text ? text.split(' ').length : 0;
  return Math.max(1, Math.ceil(words / 200));
}

export function BlogPostPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const post = usePost(slug);
  const categories = useBlogCategories();
  const [readProgress, setReadProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [slug]);

  async function handleShare() {
    const shareUrl = window.location.href;
    try {
      if (navigator.share && post.data) {
        await navigator.share({ title: post.data.title, url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Usuário cancelou ou navegador bloqueou clipboard — ignorar silenciosamente.
    }
  }

  if (post.isLoading) return <PostDetailSkeleton />;
  if (post.isError) {
    return (
      <Container className="py-12">
        <ErrorState
          title="Post não encontrado"
          message="Verifique o endereço ou tente carregar novamente."
          onRetry={() => post.refetch()}
        />
        <Link
          to="/blog"
          className="mt-4 inline-block text-sm font-semibold text-[var(--color-primary)] hover:underline"
        >
          ← Voltar para o blog
        </Link>
      </Container>
    );
  }

  const data = post.data;
  if (!data) return null;

  const cover = data.cover_image_url ?? data.og_image_url;
  const readingMinutes = estimateReadingMinutes(data.content);

  const activeCategory = data.category_id
    ? categories.data?.find((c) => c.id === data.category_id) ?? null
    : null;

  return (
    <>
      <SeoMeta
        title={data.meta_title ?? `${data.title} | Meu Destino`}
        description={
          data.meta_description ??
          data.excerpt ??
          `Leia ${data.title} no guia de viagens Meu Destino.`
        }
        path={`/blog/${data.slug}`}
        image={cover}
        imageAlt={data.title}
        type="article"
        jsonLd={[
          buildBlogPostingSchema(data, activeCategory?.nome),
          buildBreadcrumbSchema([
            { name: 'Início', path: '/' },
            { name: 'Blog', path: '/blog' },
            ...(activeCategory
              ? [{ name: activeCategory.nome, path: `/blog/categoria/${activeCategory.slug}` }]
              : []),
            { name: data.title, path: `/blog/${data.slug}` },
          ]),
        ]}
      />

      {/* Barra sutil de progresso de leitura */}
      <div
        aria-hidden="true"
        className="fixed left-0 right-0 top-16 z-30 h-0.5 bg-slate-100 md:top-[72px]"
      >
        <div
          className="h-full bg-[var(--color-primary)] transition-[width] duration-150 ease-out"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <Container className="max-w-7xl py-6 sm:py-10">
        {/* Breadcrumb editorial */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-sm"
        >
          <Link to="/" className="hover:text-[var(--color-primary)]">
            Início
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <Link to="/blog" className="hover:text-[var(--color-primary)]">
            Blog
          </Link>
          {activeCategory ? (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <Link
                to={`/blog/categoria/${activeCategory.slug}`}
                className="hover:text-[var(--color-primary)]"
              >
                {activeCategory.nome}
              </Link>
            </>
          ) : null}
        </nav>

        <div className="mt-5 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            {/* Cabeçalho editorial */}
            {activeCategory ? (
              <Link
                to={`/blog/categoria/${activeCategory.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-[var(--color-primary)] ring-1 ring-teal-100 transition-colors hover:bg-teal-100"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                {activeCategory.nome}
              </Link>
            ) : null}

            <h1 className="font-heading mt-3 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              {data.title}
            </h1>

            {data.excerpt ? (
              <p className="mt-3 max-w-3xl font-body text-base leading-relaxed text-slate-600 sm:text-lg">
                {data.excerpt}
              </p>
            ) : null}

            {/* Meta: data · local · tempo de leitura · compartilhar */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-slate-100 py-3.5 text-[13px] text-slate-600">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                {data.published_at ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    {formatDate(data.published_at)}
                  </span>
                ) : null}
                {data.location_id ? (
                  <LocationBadge locationId={data.location_id} inline />
                ) : null}
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  {readingMinutes} min de leitura
                </span>
              </div>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    Link copiado
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Compartilhar
                  </>
                )}
              </button>
            </div>

            {/* Imagem de capa — LCP com loading eager e fetchPriority high */}
            {cover ? (
              <div className="mt-6 overflow-hidden rounded-2xl bg-slate-100">
                <SafeImage
                  src={cover}
                  alt={data.title}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
              </div>
            ) : null}

            {/* Conteúdo do artigo */}
            <article
              className="prose prose-slate prose-editorial mx-auto mt-8 max-w-[70ch]
                prose-headings:font-heading prose-headings:font-bold prose-headings:text-[var(--color-primary)]
                prose-p:font-body prose-p:text-[var(--color-text)]
                prose-a:font-medium prose-a:text-[var(--color-primary)] prose-a:underline-offset-2 hover:prose-a:text-[var(--color-primary-dark)]
                prose-strong:text-slate-900"
              dangerouslySetInnerHTML={{ __html: data.content }}
            />

            {/* Widget de parceiro contextual (após o corpo do artigo, sem interromper a leitura) */}
            <DynamicWidget
              niche={resolvePostWidgetNiche({
                slug: data.slug,
                title: data.title,
                category: activeCategory?.nome,
              })}
              locationId={data.location_id}
              className="mt-12"
            />

            {/* Curadoria do editor */}
            <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-slate-200/80 bg-[var(--color-surface-tint)] p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#065f63]">
                Curadoria do editor
              </p>
              <h2 className="font-heading mt-1.5 text-lg font-bold text-slate-900 sm:text-xl">
                Planeje sua viagem com ofertas selecionadas
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Compare opções de pacotes, aluguel de carros e equipamentos de viagem nos nossos parceiros confiáveis.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  to="/pacotes-de-viagem"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 text-sm font-bold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent-dark)]"
                >
                  <Plane className="h-4 w-4" aria-hidden="true" />
                  Ver pacotes
                </Link>
                <Link
                  to="/veiculos"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] underline-offset-4 hover:underline"
                >
                  <Car className="h-4 w-4" aria-hidden="true" />
                  Alugar carro
                </Link>
                <Link
                  to="/equipamentos"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] underline-offset-4 hover:underline"
                >
                  <Luggage className="h-4 w-4" aria-hidden="true" />
                  Equipamentos
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <RelatedProductsSection postId={data.id} />
          </div>

          <aside className="lg:col-span-1">
            <div className="space-y-8 lg:sticky lg:top-24">
              {categories.isLoading ? (
                <CategorySidebarListSkeleton />
              ) : (
                <CategorySidebarList
                  categories={categories.data ?? []}
                  activeCategoryId={data.category_id}
                />
              )}
              <RecentPostsList currentPostId={data.id} />
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
