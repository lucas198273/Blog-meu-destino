import { AlertCircle } from 'lucide-react';
import { Button } from '../ui/Button';

export function ErrorState({
  title = 'Algo deu errado',
  message,
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-3 rounded-2xl border border-red-200 bg-red-50/80 px-6 py-14 text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-red-600 shadow-sm ring-1 ring-red-100">
        <AlertCircle className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="font-heading text-lg font-bold text-red-900">{title}</p>
      {message ? (
        <p className="max-w-md text-sm leading-relaxed text-red-700">{message}</p>
      ) : null}
      {onRetry ? (
        <Button variant="secondary" onClick={onRetry} className="mt-1 min-h-11">
          Tentar novamente
        </Button>
      ) : null}
    </div>
  );
}
