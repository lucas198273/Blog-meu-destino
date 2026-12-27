import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useProducts } from '../../hooks/useProducts';
import type { Product, ProductNiche } from '../../types/product';
import { cn } from '../../lib/cn';
import { ProductCard } from './ProductCard';
import { HorizontalCarousel } from '../common/HorizontalCarousel';

export const NICHE_LABELS: Record<ProductNiche, string> = {
  veiculos: 'Aluguel de veículos',
  equipamentos: 'Equipamentos de viagem',
  viagens: 'Pacotes de viagem',
};

export const NICHE_PATHS: Record<ProductNiche, string> = {
  veiculos: '/veiculos',
  equipamentos: '/equipamentos',
  viagens: '/pacotes-de-viagem',
};

export function ProductCarousel({
  niche,
  title,
  limit = 8,
  className,
  showSeeAll = true,
}: {
  niche: ProductNiche;
  title?: string;
  limit?: number;
  className?: string;
  showSeeAll?: boolean;
}) {
  const products = useProducts({ niche, page: 1, limit, sort: 'display_order' });
  const heading = title ?? NICHE_LABELS[niche];

  if (products.isLoading) {
    return (
      <section className={cn('min-w-0', className)} aria-busy="true">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-heading text-xl font-bold text-slate-900 sm:text-2xl">{heading}</h2>
        </div>
        <ProductCarouselSkeleton />
      </section>
    );
  }

  if (products.isError) return null;
  const items: Product[] = products.data?.items ?? [];
  if (items.length === 0) return null;

  return (
    <section className={cn('min-w-0', className)} aria-label={heading}>
      <div className="mb-4 flex items-baseline justify-between gap-3 sm:mb-6">
        <h2 className="font-heading text-xl font-bold text-slate-900 sm:text-2xl">{heading}</h2>
        {showSeeAll ? (
          <Link
            to={NICHE_PATHS[niche]}
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[var(--color-primary)] transition-colors hover:text-[var(--color-primary-dark)]"
          >
            Ver todos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
      <HorizontalCarousel ariaLabel={heading}>
        {items.map((product) => (
          <div
            key={product.id}
            className="w-[calc((100%-1.5rem)/1.15)] max-w-[300px] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] lg:max-w-none"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </HorizontalCarousel>
    </section>
  );
}

function ProductCarouselSkeleton() {
  return (
    <HorizontalCarousel ariaLabel="Carregando produtos">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="w-[280px] shrink-0 snap-start">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
            <div className="aspect-[4/3] w-full animate-pulse bg-slate-100" />
            <div className="flex flex-col gap-2.5 p-4">
              <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-slate-100" />
              <div className="h-11 w-full animate-pulse rounded-xl bg-slate-100" />
            </div>
          </div>
        </div>
      ))}
    </HorizontalCarousel>
  );
}
