import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { usePostProducts } from '../../hooks/usePosts';
import { useProducts } from '../../hooks/useProducts';
import type { Product } from '../../types/product';
import { formatPrice } from '../../lib/format';
import { AFFILIATE_DISCLOSURE, trackAffiliateClick } from '../../lib/affiliate';
import { SafeImage } from '../common/SafeImage';

interface RelatedProductsSectionProps {
  postId: string;
  title?: string;
}

const MAX_RELATED = 3;

export function RelatedProductsSection({
  postId,
  title = 'Ofertas recomendadas para esta viagem',
}: RelatedProductsSectionProps) {
  const products = usePostProducts(postId);
  const fallback = useProducts({
    niche: 'viagens',
    page: 1,
    limit: MAX_RELATED,
    sort: 'display_order',
  });

  if (products.isLoading) {
    return (
      <section aria-labelledby="ofertas-relacionadas" className="mt-14">
        <h2
          id="ofertas-relacionadas"
          className="mb-5 text-xl font-bold text-slate-900 sm:text-2xl"
        >
          {title}
        </h2>
        <RelatedProductsSkeleton />
      </section>
    );
  }

  if (products.isError) {
    return null;
  }

  const linkedItems: Product[] = (products.data ?? []).slice(0, MAX_RELATED);
  const items: Product[] =
    linkedItems.length > 0
      ? linkedItems
      : (fallback.data?.items ?? []).slice(0, MAX_RELATED);

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="ofertas-relacionadas"
      className="mt-14 rounded-2xl border border-slate-200/80 bg-[var(--color-surface-tint)] p-5 sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#065f63]">
            Curadoria do editor
          </p>
          <h2
            id="ofertas-relacionadas"
            className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl"
          >
            {title}
          </h2>
        </div>
        <Link
          to="/pacotes-de-viagem"
          className="text-sm font-semibold text-[var(--color-primary)] hover:underline"
        >
          Ver todos →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((product) => (
          <RelatedProductCard key={product.id} product={product} />
        ))}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-500">
        {AFFILIATE_DISCLOSURE}
      </p>
    </section>
  );
}

function RelatedProductCard({ product }: { product: Product }) {
  const cover = product.images?.[0];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-colors duration-300 hover:border-[#087e83]/30">
      <Link
        to={`/produto/${product.slug}`}
        aria-label={`Ver detalhes de ${product.nome}`}
        className="block overflow-hidden bg-[#fafafa]"
      >
        <SafeImage
          src={cover?.url}
          alt={cover?.alt?.trim() || product.nome}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full bg-[#fafafa] object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
          fallbackLabel="Sem imagem"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        {product.partner?.nome ? (
          <span className="text-[11px] font-medium text-slate-500">
            {product.partner.nome}
          </span>
        ) : null}

        <Link
          to={`/produto/${product.slug}`}
          className="font-heading line-clamp-2 text-sm font-bold leading-snug text-slate-900 transition-colors group-hover:text-[var(--color-primary)]"
        >
          {product.nome}
        </Link>

        <p className="mt-auto pt-1 font-heading text-lg font-bold text-slate-900">
          {product.preco !== null ? formatPrice(product.preco) : 'Consulte'}
          {product.preco !== null && product.price_unit ? (
            <span className="ml-1 font-body text-xs font-normal text-slate-500">
              / {product.price_unit}
            </span>
          ) : null}
        </p>

        <div className="mt-1 flex items-center gap-2">
          {product.affiliate_url ? (
            <a
              href={product.affiliate_url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              onClick={() => trackAffiliateClick(product, 'blog_post_related')}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--color-accent)] px-3 text-sm font-bold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent-dark)]"
            >
              Ver oferta
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <Link
              to={`/produto/${product.slug}`}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[var(--color-accent)] px-3 text-sm font-bold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent-dark)]"
            >
              Ver detalhes
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

function RelatedProductsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
          <div className="aspect-[4/3] w-full animate-pulse bg-slate-100" />
          <div className="flex flex-col gap-2.5 p-4">
            <div className="h-3.5 w-20 animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-slate-200" />
            <div className="h-5 w-24 animate-pulse rounded bg-slate-200" />
            <div className="h-11 w-full animate-pulse rounded-xl bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}
