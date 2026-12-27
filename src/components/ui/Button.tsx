import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost';

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-[var(--color-accent)] text-[var(--color-ink)] hover:bg-[var(--color-accent-dark)] border-transparent',
  secondary:
    'bg-white text-[var(--color-primary)] border-slate-200 hover:border-[var(--color-primary)] hover:bg-[#f4fafb]',
  ghost:
    'bg-transparent text-[var(--color-primary)] border-transparent hover:bg-[#f4fafb] hover:text-[var(--color-primary-dark)]',
};

interface CommonProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;
type ButtonLinkProps = CommonProps & { to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>;

const base =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] disabled:opacity-50';

export function Button({ variant = 'primary', className, children, ...rest }: ButtonProps) {
  return (
    <button className={cn(base, variantClasses[variant], className)} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({ to, variant = 'primary', className, children, ...rest }: ButtonLinkProps) {
  return (
    <Link to={to} className={cn(base, variantClasses[variant], className)} {...rest}>
      {children}
    </Link>
  );
}
