import { useMemo, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';

const DM_URL =
  'https://digitalmonetize.com.br/?utm_source=meudestino&utm_medium=referral&utm_campaign=powered_by';

export function Footer() {
  const year = useMemo(() => new Date().getFullYear(), []);

  function handleNewsletterSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: integrar com API de newsletter
  }

  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 text-[var(--color-text)]">
      <Container className="py-10 sm:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1.4fr] md:gap-10">
          {/* Identidade */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2"
              aria-label="Meu Destino - Página inicial"
            >
              <img
                src="/assets/logo.webp"
                alt="Meu Destino"
                loading="lazy"
                decoding="async"
                className="h-16 w-auto rounded-lg bg-white p-1 sm:h-[76.8px]"
              />
            </Link>

            <p className="font-heading mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Viagens • Destinos • Experiências
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-600">
                Pacotes de viagem
              </span>
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-600">
                Aluguel de carros
              </span>
            </div>

            <p className="mt-6 text-xs text-slate-500">
              © {year} Meu Destino. Todos os direitos reservados.
            </p>
          </div>

          {/* Links úteis */}
          <div>
            <h3 className="font-heading text-sm font-semibold text-[var(--color-text)]">Links úteis</h3>
            <nav className="mt-4 flex flex-col gap-3" aria-label="Links úteis do rodapé">
              <Link to="/blog" className="w-fit text-sm text-slate-500 transition-colors hover:text-[var(--color-primary)]">
                Blog
              </Link>
              <Link to="/pacotes-de-viagem" className="w-fit text-sm text-slate-500 transition-colors hover:text-[var(--color-primary)]">
                Pacotes de viagem
              </Link>
              <Link to="/materiais-gratuitos" className="w-fit text-sm text-slate-500 transition-colors hover:text-[var(--color-primary)]">
                Materiais gratuitos
              </Link>
              <Link to="/sobre" className="w-fit text-sm text-slate-500 transition-colors hover:text-[var(--color-primary)]">
                Sobre
              </Link>
              <Link to="/contato" className="w-fit text-sm text-slate-500 transition-colors hover:text-[var(--color-primary)]">
                Contato
              </Link>
            </nav>
          </div>

          {/* Redes sociais */}
          <div>
            <h3 className="font-heading text-sm font-semibold text-[var(--color-text)]">
              Siga o Meu Destino
            </h3>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-500 transition-all hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <InstagramIcon />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-500 transition-all hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <FacebookIcon />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-500 transition-all hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <YoutubeIcon />
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-heading text-sm font-semibold text-[var(--color-text)]">
              Receba roteiros no seu e-mail
            </h3>
            <p className="mt-2 text-sm leading-5 text-slate-500">
              Destinos, dicas e ofertas — uma vez por semana, sem spam.
            </p>

            <form
              onSubmit={handleNewsletterSubmit}
              className="mt-4 flex overflow-hidden rounded-lg border border-slate-300 bg-white focus-within:border-[var(--color-primary)]"
            >
              <input
                type="email"
                required
                placeholder="Seu e-mail"
                aria-label="Seu e-mail"
                className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-[var(--color-text)] outline-none placeholder:text-slate-400"
              />
              <button
                type="submit"
                className="shrink-0 bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent-dark)]"
              >
                Assinar
              </button>
            </form>
          </div>
        </div>

        <p className="mt-8 text-xs leading-relaxed text-slate-500">
          O Meu Destino é um guia de viagens independente. Não vendemos produtos diretamente.
        </p>

        <p className="mt-10 text-[11px] leading-relaxed text-slate-500">
          Alguns links podem gerar comissão para o Meu Destino, sem custo adicional. Preços e
          disponibilidade são definidos pelos parceiros.
        </p>

        {/* Linha inferior */}
        <div className="mt-5 flex flex-col gap-3 border-t border-slate-200 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>Conteúdo desenvolvido pela equipe Meu Destino.</span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={DM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-slate-500 transition-colors hover:text-[var(--color-primary)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            >
              Projeto digital por <span className="font-medium">Digital Monetize</span>
              <span aria-hidden="true" className="text-[12px] leading-none">↗</span>
            </a>
            <Link to="/politica-de-privacidade" className="transition-colors hover:text-[var(--color-primary)]">
              Política de Privacidade
            </Link>
            <Link to="/termos-de-uso" className="transition-colors hover:text-[var(--color-primary)]">
              Termos de Uso
            </Link>
          </div>
        </div>
      </Container>

      <div className="h-1 bg-[var(--color-primary)]" />
    </footer>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.7" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V4a21 21 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3V10H7.5v3h2.6v8h3.4Z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
      <path d="m10 9.5 5 2.5-5 2.5Z" fill="currentColor" stroke="none" />
    </svg>
  );
}
