import type { BlogPost } from '../types/blog';
import type { Product } from '../types/product';

export const SITE_ORIGIN = 'https://guiameudestino.com.br';
export const SITE_NAME = 'Meu Destino';
export const AUTHOR_NAME = 'Lucas Pereira';
export const AUTHOR_URL = `${SITE_ORIGIN}/sobre`;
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

function stripHtmlTags(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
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
  const plainText = stripHtmlTags(post.content ?? '');
  const wordCount = plainText ? plainText.split(' ').length : 0;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description,
    url,
    image: [image],
    datePublished: post.published_at ?? post.created_at,
    dateModified: post.updated_at ?? post.published_at ?? post.created_at,
    inLanguage: 'pt-BR',
    ...(wordCount > 0 ? { wordCount } : {}),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    author: {
      '@type': 'Person',
      name: AUTHOR_NAME,
      url: AUTHOR_URL,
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

export interface FaqEntry {
  question: string;
  answer: string;
}

export function extractFaqItemsFromHtml(html: string): FaqEntry[] {
  if (!html) return [];
  const sectionMatch = html.match(
    /<h2[^>]*>[^<]*(?:perguntas frequentes|dúvidas frequentes|faq)[^<]*<\/h2>([\s\S]*?)(?=<h2\b|$)/i,
  );
  if (!sectionMatch) return [];

  const sectionHtml = sectionMatch[1];
  const entries: FaqEntry[] = [];
  const qaRegex = /<h3[^>]*>([\s\S]*?)<\/h3>\s*((?:<p[^>]*>[\s\S]*?<\/p>\s*)+)/gi;
  let match: RegExpExecArray | null;

  while ((match = qaRegex.exec(sectionHtml)) !== null) {
    const question = stripHtmlTags(match[1]);
    const answer = stripHtmlTags(match[2]);
    if (question && answer) {
      entries.push({ question, answer });
    }
  }
  return entries;
}

export function buildFaqSchema(html: string): Record<string, unknown> | null {
  const entries = extractFaqItemsFromHtml(html);
  if (entries.length < 2) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entries.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: entry.answer,
      },
    })),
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
