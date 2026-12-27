import type { ReactNode } from 'react';
import { SearchX } from 'lucide-react';

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-2.5 rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm ring-1 ring-slate-200/70">
        <SearchX className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="mt-1 font-heading text-lg font-bold text-slate-900">{title}</p>
      {description ? (
        <p className="max-w-md text-sm leading-relaxed text-slate-600">{description}</p>
      ) : null}
      {action ? <div className="mt-3">{action}</div> : null}
    </div>
  );
}
