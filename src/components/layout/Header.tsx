import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { cn } from '../../lib/cn';
import { Container } from '../ui/Container';

const navItems = [
  { to: '/', label: 'Início' },
  { to: '/pacotes-de-viagem', label: 'Pacotes de viagem' },
  { to: '/veiculos', label: 'Veículos' },
  { to: '/equipamentos', label: 'Equipamentos' },
  { to: '/categorias', label: 'Categorias' },
  { to: '/blog', label: 'Blog' },
  { to: '/sobre', label: 'Sobre' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false);
    }

    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-[var(--color-bg)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--color-bg)]/85">
      <Container>
        <div className="flex h-16 items-center justify-between gap-3 md:h-[72px] md:gap-4">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            aria-label="Meu Destino - Página inicial"
            onClick={closeMenu}
          >
            <img
              src="/assets/logo.webp"
              alt="Meu Destino"
              width={120}
              height={48}
              loading="eager"
              decoding="async"
              {...({ fetchpriority: 'high' } as Record<string, string>)}
              className="h-12 w-auto rounded-lg bg-white p-1 md:h-[60px]"
            />
          </Link>

          <nav
            className="hidden items-center gap-1 md:flex lg:gap-2"
            aria-label="Navegação principal"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors lg:px-3 xl:text-sm',
                    isActive
                      ? 'bg-teal-50 font-semibold text-[var(--color-primary)]'
                      : 'text-[var(--color-text)] hover:bg-slate-50 hover:text-[var(--color-primary)]',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/pacotes-de-viagem"
              className="hidden h-10 items-center rounded-lg bg-[var(--color-accent)] px-4 text-sm font-semibold text-[var(--color-ink)] shadow-xs transition-colors hover:bg-[var(--color-accent-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] lg:inline-flex"
            >
              Planeje sua viagem
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {menuOpen
        ? createPortal(
            <div
              id="mobile-navigation"
              className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain bg-white md:hidden"
            >
              <div className="min-h-full px-4 pb-6 pt-[env(safe-area-inset-top)]">
                <div className="flex min-h-[calc(100dvh-1.5rem)] flex-col">
                  <div className="flex h-16 items-center justify-between border-b border-slate-100">
                    <Link
                      to="/"
                      aria-label="Meu Destino - Página inicial"
                      onClick={closeMenu}
                    >
                      <img
                        src="/assets/logo.webp"
                        alt="Meu Destino"
                        width={108}
                        height={44}
                        loading="eager"
                        decoding="async"
                        className="h-11 w-auto rounded-lg bg-white p-1"
                      />
                    </Link>
                    <span className="font-heading text-sm font-bold text-slate-900">
                      Menu
                    </span>
                    <button
                      type="button"
                      aria-label="Fechar navegação"
                      onClick={closeMenu}
                      className="flex h-11 w-11 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                  <nav
                    aria-label="Navegação principal"
                    className="flex flex-1 flex-col gap-1 pt-4"
                  >
                    {navItems.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === '/'}
                        onClick={closeMenu}
                        className={({ isActive }) =>
                          cn(
                            'flex min-h-12 items-center rounded-xl px-4 text-base font-semibold transition-colors',
                            isActive
                              ? 'bg-teal-50 text-teal-900'
                              : 'text-slate-700 hover:bg-slate-50',
                          )
                        }
                      >
                        {item.label}
                      </NavLink>
                    ))}
                    <Link
                      to="/pacotes-de-viagem"
                      onClick={closeMenu}
                      className="mt-auto inline-flex h-12 items-center justify-center rounded-xl bg-[var(--color-accent)] px-4 text-sm font-bold text-[var(--color-ink)] shadow-xs transition-colors hover:bg-[var(--color-accent-dark)]"
                    >
                      Planeje sua viagem
                    </Link>
                  </nav>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </header>
  );
}

