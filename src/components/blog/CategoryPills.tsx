import { cn } from '../../lib/cn';

export interface PillCategory {
  id: string;
  nome: string;
  slug: string;
}

interface CategoryPillsProps {
  categories: PillCategory[];
  activeSlug: string | null;
  onSelect: (slug: string | null) => void;
  loading?: boolean;
  ariaLabel?: string;
  allLabel?: string;
}

export function CategoryPills({
  categories,
  activeSlug,
  onSelect,
  loading = false,
  ariaLabel = 'Filtrar por categoria',
  allLabel = 'Todas',
}: CategoryPillsProps) {
  if (loading) {
    return <CategoryPillsSkeleton ariaLabel={ariaLabel} />;
  }

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="-mx-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0"
    >
      <div className="flex min-w-max gap-2.5">
        <Pill active={activeSlug === null} onClick={() => onSelect(null)}>
          {allLabel}
        </Pill>
        {categories.map((cat) => (
          <Pill key={cat.id} active={activeSlug === cat.slug} onClick={() => onSelect(cat.slug)}>
            {cat.nome}
          </Pill>
        ))}
      </div>
    </div>
  );
}

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]',
        active
          ? 'border-[var(--color-primary)] bg-[#f4fafb] text-[#065f63]'
          : 'border-slate-200 bg-white text-slate-600 hover:border-[#087e83]/30 hover:text-[var(--color-primary)]',
      )}
    >
      {children}
    </button>
  );
}

function CategoryPillsSkeleton({ ariaLabel }: { ariaLabel: string }) {
  return (
    <div className="flex min-w-max gap-2.5" aria-label={ariaLabel} role="status">
      {['w-16', 'w-24', 'w-20', 'w-28', 'w-24'].map((w, i) => (
        <div key={i} className={cn('h-10 animate-pulse rounded-full bg-slate-200', w)} />
      ))}
    </div>
  );
}
