import { useMemo, type ReactNode } from 'react';
import { SeoMeta } from '../components/common/SeoMeta';
import { Link, useParams } from 'react-router-dom';
import { Calendar, ExternalLink, Tag, User } from 'lucide-react';
import { useProduct } from '../hooks/useProducts';
import { formatDate, formatPrice } from '../lib/format';
import { Container } from '../components/ui/Container';
import { Badge } from '../components/ui/Badge';
import { ProductDetailSkeleton } from '../components/common/Skeletons';
import { ErrorState } from '../components/common/ErrorState';
import { buildBreadcrumbSchema, buildProductSchema } from '../lib/seo';
import { SafeImage } from '../components/common/SafeImage';
import { AFFILIATE_DISCLOSURE, trackAffiliateClick } from '../lib/affiliate';

function toEmbedUrl(url: string | null): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtube.com')) {
      const id = parsed.searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (parsed.hostname === 'youtu.be') {
      const id = parsed.pathname.replace('/', '');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (parsed.hostname.includes('vimeo.com')) {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
    return null;
  } catch {
    return null;
  }
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string | null;
}) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-4">
      <span className="mt-0.5 text-[var(--color-primary)]" aria-hidden="true">
        {icon}
      </span>
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-slate-900">{value}</p>
      </div>
    </div>
  );
}

export function ProductPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const product = useProduct(slug);
  const data = product.data;

  const derived = useMemo(() => {
    if (!data) return null;
    const startDate = formatDate(data.start_date) || null;
    const embedUrl = toEmbedUrl(data.video_url);
    const hasInfo = Boolean(startDate);
    return { startDate, embedUrl, hasInfo };
  }, [data]);

  if (product.isLoading) return <ProductDetailSkeleton />;
  if (product.isError) {
    return (
      <Container className="py-12">
        <ErrorState title="Destino não encontrado" />
        <Link to="/pacotes-de-viagem" className="mt-4 inline-block text-sm font-semibold text-[var(--color-primary)] hover:underline">
          ← Voltar aos pacotes
        </Link>
      </Container>
    );
  }

  if (!data || !derived) return null;

  const cover = data.images[0];
  const partner = data.partner;

  return (
    <>
      <SeoMeta
        title={data.meta_title ?? `${data.nome} | Meu Destino`}
        description={data.meta_description ?? data.descricao ?? `Conheça ${data.nome} e encontre opções para sua viagem.`}
        path={`/destino/${data.slug}`}
        image={cover?.url}
        imageAlt={cover?.alt?.trim() || data.nome}
        type="product"
        jsonLd={[
          buildProductSchema(data, `/destino/${data.slug}`),
          buildBreadcrumbSchema([
            { name: 'Início', path: '/' },
            { name: 'Pacotes de viagem', path: '/pacotes-de-viagem' },
            { name: data.nome, path: `/destino/${data.slug}` },
          ]),
        ]}
      />

      <Container className="py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-sm">
          <Link to="/" className="hover:text-[var(--color-primary)]">Início</Link>
          <span aria-hidden="true" className="text-slate-400">/</span>
          <Link to="/pacotes-de-viagem" className="hover:text-[var(--color-primary)]">Pacotes de viagem</Link>
          <span aria-hidden="true" className="text-slate-400">/</span>
          <span className="text-slate-700">{data.nome}</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            {cover ? (
              <SafeImage
                src={cover.url}
                alt={cover.alt?.trim() || `Imagem de ${data.nome}`}
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/3] w-full rounded-2xl border border-slate-200/80 bg-[#fafafa] object-cover"
                fallbackLabel="Sem imagem"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-100 text-sm text-slate-400">
                Sem imagem
              </div>
            )}

            <div className="mt-8">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-primary-dark)]">Destino em destaque</p>
              <h1 className="font-heading mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{data.nome}</h1>
              {data.preco !== null ? <p className="mt-4 font-heading text-2xl font-bold text-slate-900">{formatPrice(data.preco)}</p> : null}
              {partner ? (
                <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-4 py-2.5">
                  <span className="text-sm text-slate-600">Oferta em parceria com</span>
                  {partner.logo_url ? (
                    <SafeImage
                      src={partner.logo_url}
                      alt={`Logotipo de ${partner.nome}`}
                      loading="lazy"
                      decoding="async"
                      className="h-7 max-w-[110px] object-contain"
                      fallbackLabel=""
                    />
                  ) : null}
                  <span className="text-sm font-semibold text-slate-900">{partner.nome}</span>
                </div>
              ) : null}
              {data.descricao ? (
                <div className="mt-6 max-w-[70ch] whitespace-pre-line font-body text-[15px] leading-7 text-slate-600">
                  {data.descricao}
                </div>
              ) : null}
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 lg:sticky lg:top-24">
              <p className="font-heading text-lg font-bold text-slate-900">Planeje sua visita</p>
              {data.preco !== null ? (
                <p className="mt-2 text-sm text-slate-600">
                  A partir de <span className="font-semibold text-slate-900">{formatPrice(data.preco)}</span>
                </p>
              ) : null}

              <div className="mt-5 flex flex-col gap-3">
                {data.affiliate_url ? (
                  <a
                    href={data.affiliate_url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    onClick={() => trackAffiliateClick(data, 'destination_page')}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent-dark)]"
                  >
                    Ver oferta do destino
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
                <Link
                  to="/pacotes-de-viagem"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-[var(--color-primary)] transition-colors hover:border-[#087e83]/30 hover:bg-[#f4fafb]"
                >
                  Ver pacotes relacionados
                </Link>
                <Link
                  to="/veiculos"
                  className="inline-flex min-h-[44px] items-center justify-center text-sm font-semibold text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-[var(--color-primary)]"
                >
                  Comparar veículos
                </Link>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-500">{AFFILIATE_DISCLOSURE}</p>
            </div>
          </aside>
        </div>

        {derived.hasInfo ? (
          <section className="mt-12">
            <h2 className="font-heading mb-6 text-xl font-bold text-slate-900">Informações da oferta</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              <InfoItem icon={<Calendar className="h-5 w-5" />} label="Início" value={derived.startDate} />
            </div>

            {data.tags.length > 0 ? (
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <Tag className="h-4 w-4 text-slate-500" aria-hidden="true" />
                {data.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            ) : null}
          </section>
        ) : null}

        {data.coordinator_name ? (
          <section className="mt-12">
            <h2 className="font-heading mb-6 text-xl font-bold text-slate-900">Quem indica</h2>
            <div className="flex flex-col gap-5 rounded-2xl border border-slate-200/80 bg-white p-6 sm:flex-row sm:items-start">
              {data.coordinator_photo_url ? (
                <SafeImage
                  src={data.coordinator_photo_url}
                  alt={`Foto de ${data.coordinator_name}`}
                  loading="lazy"
                  decoding="async"
                  className="h-20 w-20 shrink-0 rounded-full object-cover"
                  fallbackLabel=""
                />
              ) : (
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <User className="h-8 w-8" aria-hidden="true" />
                </span>
              )}
              <div>
                <p className="text-base font-semibold text-slate-900">{data.coordinator_name}</p>
                {data.coordinator_bio ? <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">{data.coordinator_bio}</p> : null}
              </div>
            </div>
          </section>
        ) : null}

        {derived.embedUrl ? (
          <section className="mt-12">
            <h2 className="font-heading mb-6 text-xl font-bold text-slate-900">Vídeo do destino</h2>
            <div className="aspect-video w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100">
              <iframe
                src={derived.embedUrl}
                title={`Vídeo do destino ${data.nome}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </section>
        ) : null}

        {data.syllabus ? (
          <section className="mt-12">
            <h2 className="font-heading mb-6 text-xl font-bold text-slate-900">Roteiro</h2>
            <article className="prose prose-slate max-w-none" dangerouslySetInnerHTML={{ __html: data.syllabus }} />
          </section>
        ) : null}

        {data.requirements ? (
          <section className="mt-12">
            <h2 className="font-heading mb-6 text-xl font-bold text-slate-900">Dicas práticas</h2>
            <p className="max-w-[70ch] whitespace-pre-line text-[15px] leading-7 text-slate-600">{data.requirements}</p>
          </section>
        ) : null}
      </Container>
    </>
  );
}