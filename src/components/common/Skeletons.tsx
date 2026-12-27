import { Container } from '../ui/Container';

export function RouteSkeleton() {
  return (
    <Container className="py-10 sm:py-14" aria-busy="true" aria-label="Carregando página">
      <div className="h-8 w-56 animate-pulse rounded-lg bg-slate-200" />
      <div className="mt-3 h-4 w-80 max-w-full animate-pulse rounded bg-slate-100" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
            <div className="aspect-[16/10] w-full animate-pulse bg-slate-100" />
            <div className="space-y-3 p-5">
              <div className="h-5 w-4/5 animate-pulse rounded bg-slate-200" />
              <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}

export function PostGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Carregando artigos">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
          <div className="aspect-[16/10] w-full animate-pulse bg-slate-100" />
          <div className="space-y-3 p-5">
            <div className="h-3.5 w-24 animate-pulse rounded bg-slate-100" />
            <div className="h-5 w-4/5 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Carregando ofertas">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
          <div className="aspect-[4/3] w-full animate-pulse bg-slate-100" />
          <div className="space-y-3 p-5">
            <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-slate-100" />
            <div className="mt-4 border-t border-slate-100 pt-3">
              <div className="h-6 w-24 animate-pulse rounded bg-slate-200" />
              <div className="mt-3 h-11 w-full animate-pulse rounded-xl bg-slate-200" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function PostDetailSkeleton() {
  return (
    <Container className="max-w-7xl py-8" aria-busy="true" aria-label="Carregando artigo">
      <div className="h-4 w-48 animate-pulse rounded bg-slate-200" />
      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-5">
          <div className="aspect-video w-full animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-9 w-4/5 animate-pulse rounded-lg bg-slate-200" />
          <div className="h-5 w-3/4 animate-pulse rounded bg-slate-100" />
          <div className="flex gap-4">
            <div className="h-4 w-28 animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-28 animate-pulse rounded bg-slate-100" />
          </div>
          <div className="space-y-3 pt-4">
            <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
          </div>
        </div>
        <aside className="space-y-6">
          <div className="h-56 animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-64 animate-pulse rounded-2xl bg-slate-100" />
        </aside>
      </div>
    </Container>
  );
}

export function ProductDetailSkeleton() {
  return (
    <Container className="py-8 sm:py-10" aria-busy="true" aria-label="Carregando oferta">
      <div className="h-4 w-44 animate-pulse rounded bg-slate-200" />
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="aspect-[4/3] w-full animate-pulse rounded-2xl bg-slate-100" />
        <div className="space-y-4">
          <div className="h-9 w-4/5 animate-pulse rounded-lg bg-slate-200" />
          <div className="h-16 w-full animate-pulse rounded-xl bg-slate-100" />
          <div className="h-44 w-full animate-pulse rounded-2xl bg-slate-100" />
        </div>
      </div>
    </Container>
  );
}

export function CategoryGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Carregando categorias">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="h-32 animate-pulse rounded-2xl border border-slate-200/80 bg-slate-100" />
      ))}
    </div>
  );
}
