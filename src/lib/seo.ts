import type { BlogPost } from '../types/blog';
import type { Product } from '../types/product';

export const SITE_ORIGIN = 'https://guiameudestino.com.br';
export const SITE_NAME = 'Meu Destino';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/assets/og-meudestino.jpg`;
export const DM_REFERRAL_URL =
  'https://digitalmonetize.com.br/?utm_source=meudestino&utm_medium=referral&utm_campaign=powered_by';

export function canonicalUrl(pathname: string): string {
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return new URL(normalizedPath, SITE_ORIGIN).toString();
}

export function absoluteUrl(pathOrUrl?: string | null, fallback = DEFAULT_OG_IMAGE): string {
  if (!pathOrUrl || !pathOrUrl.trim()) return fallback;
  const trimmed = pathOrUrl.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return canonicalUrl(trimmed);
}

export function buildWebsiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_ORIGIN,
    inLanguage: 'pt-BR',
    description:
      'Blog editorial de viagens com roteiros práticos, guias de destinos e curadoria transparente de pacotes, aluguel de carros e equipamentos.',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_ORIGIN}/blog?category={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_ORIGIN,
    logo: absoluteUrl('/assets/logo.webp'),
    description:
      'Guia de viagens independente com roteiros editoriais e curadoria de ofertas de parceiros.',
    creator: {
      '@type': 'Organization',
      name: 'Digital Monetize',
      url: 'https://digitalmonetize.com.br',
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildBlogPostingSchema(
  post: BlogPost,
  categoryName?: string | null,
): Record<string, unknown> {
  const url = canonicalUrl(`/blog/${post.slug}`);
  const image = absoluteUrl(post.og_image_url ?? post.cover_image_url);
  const description =
    post.meta_description ??
    post.excerpt ??
    `Leia ${post.title} no guia editorial de viagens Meu Destino.`;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description,
    image: [image],
    datePublished: post.published_at ?? post.created_at,
    dateModified: post.updated_at ?? post.published_at ?? post.created_at,
    inLanguage: 'pt-BR',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    author: {
      '@type': 'Organization',
      name: `Equipe Editorial ${SITE_NAME}`,
      url: SITE_ORIGIN,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_ORIGIN,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/assets/logo.webp'),
      },
    },
    ...(categoryName ? { articleSection: categoryName } : {}),
  };
}

export function buildProductSchema(product: Product, pathname: string): Record<string, unknown> {
  const url = canonicalUrl(pathname);
  const image = absoluteUrl(product.images?.[0]?.url);
  const description =
    product.meta_description ??
    product.descricao ??
    `Conheça ${product.nome} e compare esta oferta selecionada pelo Meu Destino.`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.nome,
    description,
    image: [image],
    ...(product.partner?.nome
      ? {
          brand: {
            '@type': 'Brand',
            name: product.partner.nome,
          },
        }
      : {}),
    offers: {
      '@type': 'Offer',
      url: product.affiliate_url || url,
      priceCurrency: 'BRL',
      ...(product.preco !== null && Number.isFinite(Number(product.preco))
        ? { price: Number(product.preco).toFixed(2) }
        : {}),
      availability: 'https://schema.org/InStock',
      ...(product.partner?.nome
        ? {
            seller: {
              '@type': 'Organization',
              name: product.partner.nome,
            },
          }
        : {}),
    },
  };
}
