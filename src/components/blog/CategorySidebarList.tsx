import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { cn } from '../../lib/cn';
import type { BlogCategory } from '../../types/blog';

interface CategorySidebarListProps {
  categories: BlogCategory[];
  activeCategoryId: string | null;
}

export function CategorySidebarList({ categories, activeCategoryId }: CategorySidebarListProps) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
      <h2 className="font-heading border-l-4 border-[var(--color-primary)] pl-3 text-lg font-bold text-slate-900">Categorias</h2>
      <nav aria-label="Categorias do blog" className="mt-4">
        <ul className="flex flex-col gap-1">
          <li>
            <Link to="/blog" className={cn('flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-slate-50', activeCategoryId === null ? 'bg-[#f4fafb] text-[var(--color-primary-dark)]' : 'text-slate-600')} aria-current={activeCategoryId === null ? 'page' : undefined}>
              Todas as categorias
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
            </Link>
          </li>
          {categories.map((cat) => {
            const isActive = activeCategoryId === cat.id;
            return (
              <li key={cat.id}>
                <Link to={`/blog/categoria/${cat.slug}`} className={cn('flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-slate-50', isActive ? 'bg-[#f4fafb] text-[var(--color-primary-dark)]' : 'text-slate-600')} aria-current={isActive ? 'page' : undefined}>
                  {cat.nome}
                  <ChevronRight className={cn('h-4 w-4 shrink-0 transition-colors', isActive ? 'text-[var(--color-primary)]' : 'text-slate-400')} />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

export function CategorySidebarListSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
      <div className="h-6 w-32 animate-pulse rounded bg-slate-200" />
      <ul className="mt-4 flex flex-col gap-2">
        {Array.from({ length: 4 }).map((_, i) => <li key={i} className="h-10 animate-pulse rounded-lg bg-slate-100" />)}
      </ul>
    </div>
  );
}
