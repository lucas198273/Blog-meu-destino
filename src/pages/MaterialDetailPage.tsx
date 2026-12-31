import { Link, useParams } from 'react-router-dom';
import { Download } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { SeoMeta } from '../components/common/SeoMeta';
import { buildBreadcrumbSchema } from '../lib/seo';
import { MATERIALS_BASE_PATH, findMaterial } from '../data/materials';
import { NotFoundPage } from './NotFoundPage';

export function MaterialDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const material = findMaterial(slug);

  if (!material) {
    return <NotFoundPage />;
  }

  const path = `${MATERIALS_BASE_PATH}/${material.slug}`;

  return (
    <>
      <SeoMeta
        title={material.seoTitle}
        description={material.seoDescription}
        path={path}
        jsonLd={buildBreadcrumbSchema([
          { name: 'Início', path: '/' },
          { name: 'Materiais gratuitos', path: MATERIALS_BASE_PATH },
          { name: material.title, path },
        ])}
      />

      <section className="border-b border-slate-200/80 bg-[var(--color-bg-warm)]">
        <Container className="py-10 sm:py-14">
          <nav aria-label="Você está aqui" className="text-sm text-slate-500">
            <Link to="/" className="hover:text-[var(--color-primary)]">
              Início
            </Link>
            <span aria-hidden="true"> › </span>
            <Link to={MATERIALS_BASE_PATH} className="hover:text-[var(--color-primary)]">
              Materiais gratuitos
            </Link>
          </nav>
          <h1 className="font-heading mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            {material.title}
          </h1>
          <div className="mt-5 max-w-[68ch] space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {material.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={material.pdfPath}
              download={material.downloadName}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent-dark)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Baixar PDF grátis
            </a>
            <span className="text-sm text-slate-500">
              PDF · {material.pages} páginas · A4 · sem cadastro
            </span>
          </div>
        </Container>
      </section>

      <Container className="py-12 sm:py-14">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-10">
            <section>
              <h2 className="font-heading text-2xl font-bold text-slate-900">O que tem dentro</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-7 text-slate-700 sm:text-base">
                {material.contents.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            {material.howToUse ? (
              <section>
                <h2 className="font-heading text-2xl font-bold text-slate-900">Como usar</h2>
                <p className="mt-4 text-[15px] leading-7 text-slate-700 sm:text-base">
                  {material.howToUse}
                </p>
              </section>
            ) : null}

            <section>
              <h2 className="font-heading text-2xl font-bold text-slate-900">Perguntas frequentes</h2>
              <dl className="mt-4 space-y-5">
                {material.faq.map((item) => (
                  <div key={item.question}>
                    <dt className="font-heading text-base font-bold text-[#065f63]">
                      {item.question}
                    </dt>
                    <dd className="mt-1 text-[15px] leading-7 text-slate-700 sm:text-base">
                      {item.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
              <h2 className="font-heading text-lg font-bold text-slate-900">Leia no blog</h2>
              <ul className="mt-3 space-y-3">
                {material.related.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[15px] leading-6 text-[var(--color-primary)] underline-offset-2 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-[#f4fafb] p-5">
              <h2 className="font-heading text-lg font-bold text-slate-900">Outros materiais</h2>
              <Link
                to={MATERIALS_BASE_PATH}
                className="mt-3 inline-block text-[15px] text-[var(--color-primary)] underline-offset-2 hover:underline"
              >
                Ver todos os materiais gratuitos
              </Link>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
