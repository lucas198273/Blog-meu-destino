import { Link } from 'react-router-dom';
import { ExternalLink, MapPin } from 'lucide-react';
import { formatPrice } from '../../lib/format';
import { trackAffiliateClick } from '../../lib/affiliate';
import type { Product } from '../../types/product';
import { Card } from '../ui/Card';
import { SafeImage } from '../common/SafeImage';

function asText(value: unknown): string {
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number') return String(value);
  return '';
}

export function ProductCard({ product }: { product: Product }) {
  const image = product.images?.[0];
  const cover = image?.url;
  const partner = product.partner;
  const meta = (product.metadata ?? {}) as Record<string, unknown>;
  const isVehicle = product.niche === 'veiculos' || product.kind === 'vehicle';

  const transmissao = asText(meta.transmissao ?? meta.transmission);
  const portas = meta.portas ?? meta.doors;
  const arCondicionado = Boolean(meta.ar_condicionado ?? meta.air_conditioning);
  const lugares = meta.lugares ?? meta.seats ?? meta.assentos;

  const specs: string[] = [];
  if (transmissao) {
    specs.push(transmissao.charAt(0).toUpperCase() + transmissao.slice(1).toLowerCase());
  }
  if (lugares !== undefined && lugares !== null && asText(lugares) !== '') {
    specs.push(`${lugares} lugares`);
  }
  if (portas !== undefined && portas !== null && asText(portas) !== '') {
    specs.push(`${portas} portas`);
  }
  if (arCondicionado) {
    specs.push('A/C');
  }

  const ctaLabel = isVehicle ? 'Alugar agora' : 'Ver oferta';
  const ctaClass =
    'inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[var(--color-accent)] px-4 text-sm font-bold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] @xs:w-auto';

  return (
    <Card className="group relative flex h-full w-full @container flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-none transition-colors duration-300 hover:border-[#087e83]/30 hover:shadow-none">
      <div className="relative overflow-hidden bg-[#fafafa]">
        <Link
          to={`/produto/${product.slug}`}
          aria-label={`Ver detalhes de ${product.nome}`}
          className="block"
        >
          <SafeImage
            src={cover}
            alt={
              image?.alt?.trim() ||
              `Imagem de ${product.nome}${partner ? ` - oferta de ${partner.nome}` : ''}`
            }
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full bg-[#fafafa] object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
            fallbackLabel="Sem imagem"
          />
        </Link>

        {product.featured ? (
          <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-[var(--color-accent)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-ink)]">
            Destaque
          </span>
        ) : null}

        {partner?.logo_url ? (
          <SafeImage
            src={partner.logo_url}
            alt={`Logo ${partner.nome}`}
            loading="lazy"
            decoding="async"
            className="absolute right-3 top-3 z-10 h-6 max-h-6 w-auto max-w-[88px] rounded-md bg-white/95 p-0.5 object-contain ring-1 ring-slate-100"
          />
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5 px-4 pt-4 sm:px-5">
        {partner?.nome ? (
          <span className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
            {partner.nome}
          </span>
        ) : null}
        <Link
          to={`/produto/${product.slug}`}
          className="font-heading line-clamp-2 text-base font-bold leading-snug text-[var(--color-text)] transition-colors hover:text-[var(--color-primary)] sm:text-[17px]"
        >
          {product.nome}
        </Link>
        {product.location?.nome ? (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
            {product.location.nome}
          </span>
        ) : null}
        {isVehicle && specs.length > 0 ? (
          <p className="text-xs leading-relaxed text-slate-500">{specs.join(' · ')}</p>
        ) : null}
      </div>

      <div className="mt-auto flex flex-col gap-2.5 px-4 py-4 sm:px-5">
        <div className="flex flex-col items-stretch gap-2.5 @xs:flex-row @xs:items-center @xs:justify-between">
          {product.preco !== null ? (
            <div className="flex min-w-0 flex-col">
              <span className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                A partir de
              </span>
              <div className="flex min-w-0 items-baseline gap-0.5">
                <span className="font-heading whitespace-nowrap text-[20px] font-bold text-slate-900">
                  {formatPrice(product.preco)}
                </span>
                {product.price_unit ? (
                  <span className="truncate text-xs font-medium text-slate-500">
                    /{product.price_unit.replace(/^por\s+/i, '')}
                  </span>
                ) : null}
              </div>
            </div>
          ) : (
            <span className="text-sm font-semibold text-slate-600">Consulte o parceiro</span>
          )}

          {product.affiliate_url ? (
            <a
              href={product.affiliate_url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              onClick={() => trackAffiliateClick(product, 'product_card')}
              className={ctaClass}
            >
              {ctaLabel}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <Link to={`/produto/${product.slug}`} className={ctaClass}>
              {ctaLabel}
            </Link>
          )}
        </div>

        {product.affiliate_url ? (
          <Link
            to={`/produto/${product.slug}`}
            className="text-center text-xs font-medium text-slate-500 transition-colors hover:text-[var(--color-primary)] @xs:text-left"
          >
            Ver detalhes da oferta →
          </Link>
        ) : null}
      </div>
    </Card>
  );
}
