import { useState, type ImgHTMLAttributes } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '../../lib/cn';

interface SafeImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'fetchPriority'> {
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackClassName?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt = '',
  className,
  fallbackClassName,
  fallbackLabel,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  onError,
  ...rest
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Imagem indisponível'}
        className={cn(
          'flex flex-col items-center justify-center gap-1.5 bg-slate-100 text-slate-400',
          className,
          fallbackClassName,
        )}
      >
        <ImageOff className="h-6 w-6 opacity-70" aria-hidden="true" />
        {fallbackLabel ? (
          <span className="text-xs font-medium">{fallbackLabel}</span>
        ) : null}
      </div>
    );
  }

  const priorityProps = fetchPriority
    ? ({ fetchpriority: fetchPriority } as Record<string, string>)
    : undefined;

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      className={className}
      {...priorityProps}
      onError={(e) => {
        setFailed(true);
        onError?.(e);
      }}
      {...rest}
    />
  );
}

