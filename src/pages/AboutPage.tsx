import { Link } from 'react-router-dom';
import { MapPin, Plane, Backpack, CarFront, Compass } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { ButtonLink } from '../components/ui/Button';
import { SeoMeta } from '../components/common/SeoMeta';
import { DM_REFERRAL_URL, buildBreadcrumbSchema } from '../lib/seo';

const BANNER_SOBRE_SRC = '/assets/banner-sobre-meudestino.webp';

const highlights = [
  {
    icon: MapPin,
    title: 'Destinos e roteiros',
    description:
      'Guias detalhados, pontos turísticos imperdíveis e dicas de quem já foi — para você planejar sem imprevistos.',
  },
  {
    icon: Plane,
    title: 'Pacotes e passagens',
    description:
      'Ofertas selecionadas com parceiros confiáveis, com preços transparentes e reserva direta.',
  },
  {
    icon: CarFront,
    title: 'Aluguel de veículos',
    description:
      'Compare opções de locação em todo o Brasil e escolha o carro ideal para sua viagem.',
  },
  {
    icon: Backpack,
    title: 'Equipamentos de viagem',
    description:
      'Mochilas, acessórios e o que você precisa levar — recomendações práticas para escolher melhor.',
  },
];

export function AboutPage() {
  return (
    <>
      <SeoMeta
        title="Sobre Nós | Meu Destino"
        description="Conheça o Meu Destino: guia de viagens independente que conecta você a roteiros, pacotes, veículos e equipamentos através de parceiros confiáveis."
        path="/sobre"
        image={BANNER_SOBRE_SRC}
        imageAlt="Estrada costeira panorâmica do guia de viagens Meu Destino"
        jsonLd={buildBreadcrumbSchema([
          { name: 'Início', path: '/' },
          { name: 'Sobre', path: '/sobre' },
        ])}
      />

      <section className="border-b border-slate-200/80 bg-[var(--color-bg-warm)]">
        <Container className="py-12 sm:py-16">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#065f63]">
              <span className="h-[2px] w-6 bg-[var(--color-accent)]" aria-hidden="true" />
              Quem somos
            </p>
            <h1 className="font-heading mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Um guia de viagens feito para quem quer decidir bem
            </h1>
            <p className="mt-5 max-w-[68ch] text-base leading-relaxed text-slate-600 sm:text-lg">
              Somos o guia que transforma inspiração em roteiro — e roteiro em viagem inesquecível, com
              curadoria independente e transparência sobre parcerias.
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 sm:mt-10">
            <img
              src={BANNER_SOBRE_SRC}
              alt="Estrada costeira panorâmica entre falésias e mar verde-petróleo"
              width={1600}
              height={700}
              loading="eager"
              {...({ fetchpriority: 'high' } as Record<string, string>)}
              decoding="async"
              className="aspect-[16/7] w-full object-cover"
            />
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-16">
        <div className="mx-auto max-w-[68ch]">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f4fafb] text-[var(--color-primary)] ring-1 ring-slate-200/80">
            <Compass className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="mt-6 space-y-6 font-body text-[15px] leading-7 text-slate-700 sm:text-base">
            <p>
              O <strong className="font-semibold text-slate-900">Meu Destino</strong> é um guia de viagens
              independente que conecta você a roteiros, pacotes, aluguel de veículos e equipamentos
              através de parceiros confiáveis.
            </p>
            <p>
              Nasceu de uma paixão simples: ajudar pessoas a explorarem o mundo — do balneário vizinho
              à cidade histórica do outro lado do país — com informação de qualidade e sem burocracia.
              Aqui você encontra roteiros detalhados, pontos turísticos imperdíveis, dicas práticas de
              quem já foi e seleções honestas de ofertas.
            </p>
            <p>
              Para sustentar o blog, trabalhamos com parcerias de afiliados. Isso significa que, quando
              você reserva através dos nossos links, podemos receber uma comissão, sem nenhum custo
              adicional para você. Nossa seleção prioriza sempre transparência, utilidade e boas
              experiências de viagem.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 transition-colors hover:border-[#087e83]/30"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#f4fafb] text-[var(--color-primary)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-heading mt-4 text-base font-bold text-slate-900">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-6">
          <ButtonLink to="/blog" className="min-h-[48px]">
            Explorar roteiros
          </ButtonLink>
          <Link
            to="/pacotes-de-viagem"
            className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[var(--color-primary)] underline-offset-4 hover:underline"
          >
            Ver pacotes selecionados →
          </Link>
        </div>

        <p className="mt-10 border-t border-slate-200 pt-6 text-center text-xs text-slate-500 sm:text-[13px]">
          Este site foi projetado e desenvolvido pela{' '}
          <a
            href={DM_REFERRAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-slate-600 transition-colors hover:text-[var(--color-primary)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
          >
            Digital Monetize
          </a>
          .
        </p>
      </Container>
    </>
  );
}
