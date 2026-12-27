import { trackEvent } from './analytics';
import type { Product } from '../types/product';

export const AFFILIATE_DISCLOSURE =
  'Links de parceiros: ao reservar ou comprar por aqui, você apoia o Meu Destino sem nenhum custo adicional.';

export function trackAffiliateClick(
  product: Pick<Product, 'id' | 'slug' | 'nome' | 'niche' | 'partner' | 'affiliate_url'>,
  placement: string,
): void {
  trackEvent('affiliate_click', {
    product_id: product.id,
    product_slug: product.slug,
    product_name: product.nome,
    niche: product.niche ?? null,
    partner: product.partner?.nome ?? null,
    placement,
    destination_url: product.affiliate_url ?? null,
  });
}

