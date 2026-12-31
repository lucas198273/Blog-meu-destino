import { Link } from 'react-router-dom';
import { Download, FileText } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { SeoMeta } from '../components/common/SeoMeta';
import { buildBreadcrumbSchema } from '../lib/seo';
import { MATERIALS_BASE_PATH, materials } from '../data/materials';

export function MaterialsPage() {
  return (
    <>
      <SeoMeta
        title="Materiais gratuitos para planejar a viagem | Guia Meu Destino"
        description="Baixe grátis e imprima o checklist de viagem, o roteiro do Carnaval 2027 na Serra da Mantiqueira e o planejador das férias de janeiro de 2027."
        path={MATERIALS_BASE_PATH}
        jsonLd={buildBreadcrumbSchema([
          { name: 'Início', path: '/' },
          { name: 'Materiais gratuitos', path: MATERIALS_BASE_PATH },
        ])}
      />

      <section className="border-b border-slate-200/80 bg-[var(--color-bg-warm)]">
        <Container className="py-12 sm:py-16">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#065f63]">
              <span className="h-[2px] w-6 bg-[var(--color-accent)]" aria-hidden="true" />
              Materiais gratuitos
            </p>
            <h1 className="font-heading mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Materiais gratuitos para planejar a viagem
            </h1>
            <p className="mt-5 max-w-[68ch] text-base leading-relaxed text-slate-600 sm:text-lg">
              Três materiais em PDF para imprimir ou usar no celular, preparados pela Equipe
              Editorial Meu Destino a partir dos guias publicados no blog. O download é direto,
              sem cadastro. Você pode compartilhar e imprimir livremente, mantendo o crédito e o
              link para o Guia Meu Destino.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        <ul className="grid gap-6 md:grid-cols-3">
          {materials.map((material) => (
            <li
              key={material.slug}
              className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f4fafb] text-[var(--color-primary)] ring-1 ring-slate-200/80">
                <FileText className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-heading mt-5 text-xl font-bold leading-snug text-slate-900">
                <Link
                  to={`${MATERIALS_BASE_PATH}/${material.slug}`}
                  className="hover:text-[var(--color-primary)]"
                >
                  {material.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 text-[15px] leading-7 text-slate-600">
                {material.cardSummary}
              </p>
              <p className="mt-3 text-sm text-slate-500">PDF · {material.pages} páginas · A4</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={material.pdfPath}
                  download={material.downloadName}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent-dark)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Baixar PDF
                </a>
                <Link
                  to={`${MATERIALS_BASE_PATH}/${material.slug}`}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-primary)] transition-colors hover:border-[var(--color-primary)] hover:bg-[#f4fafb]"
                >
                  Ver detalhes
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
