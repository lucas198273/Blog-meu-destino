import { describe, expect, it } from 'vitest';
import type { BlogPost } from '../types/blog';
import {
  AUTHOR_NAME,
  SITE_ORIGIN,
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  extractFaqItemsFromHtml,
} from './seo';

const samplePost: BlogPost = {
  id: '1468410a-eb84-4d9c-bee1-c1e77cdf7691',
  category_id: 'cat-1',
  location_id: null,
  title: 'Porto de Galinhas com crianças: roteiro de 5 dias',
  slug: 'porto-de-galinhas-com-criancas-roteiro',
  excerpt: 'Roteiro flexível de 5 dias em família.',
  cover_image_url: 'https://guiameudestino.com.br/assets/porto.webp',
  og_image_url: null,
  status: 'published',
  featured: false,
  tags: [],
  published_at: '2026-11-01T12:00:00Z',
  created_at: '2026-11-01T12:00:00Z',
  updated_at: '2026-12-31T14:00:00Z',
  meta_title: 'Porto de Galinhas com crianças: roteiro de 5 dias (2027)',
  meta_description: 'Monte 5 dias em Porto de Galinhas com crianças: onde ficar, marés e piscinas naturais.',
  content:
    '<p>Guia prático para famílias.</p>' +
    '<h2>Perguntas frequentes sobre Porto de Galinhas com crianças</h2>' +
    '<h3>Quantos dias são ideais?</h3>' +
    '<p>Cinco dias permitem acomodar chegada, piscinas naturais e descanso.</p>' +
    '<h3>É melhor ficar na vila ou em resort?</h3>' +
    '<p>Depende da rotina desejada pela família.</p>' +
    '<h2>Fontes e atualização</h2><p>Fontes oficiais.</p>',
};

describe('seo structured data builders', () => {
  it('emits valid BlogPosting JSON-LD with real Person author and wordCount', () => {
    const schema = buildBlogPostingSchema(samplePost, 'Destinos');
    const serialized = JSON.parse(JSON.stringify(schema));
    expect(serialized['@context']).toBe('https://schema.org');
    expect(serialized['@type']).toBe('BlogPosting');
    expect(serialized.headline).toBe(samplePost.title);
    expect(serialized.url).toBe(`${SITE_ORIGIN}/blog/${samplePost.slug}`);
    expect(serialized.author).toEqual({
      '@type': 'Person',
      name: AUTHOR_NAME,
      url: `${SITE_ORIGIN}/sobre`,
    });
    expect(serialized.publisher['@type']).toBe('Organization');
    expect(serialized.articleSection).toBe('Destinos');
    expect(serialized.wordCount).toBeGreaterThan(10);
  });

  it('extracts FAQ entries and emits valid FAQPage JSON-LD', () => {
    const items = extractFaqItemsFromHtml(samplePost.content);
    expect(items).toHaveLength(2);
    expect(items[0].question).toBe('Quantos dias são ideais?');
    const faqSchema = buildFaqSchema(samplePost.content);
    expect(faqSchema).not.toBeNull();
    const serialized = JSON.parse(JSON.stringify(faqSchema));
    expect(serialized['@type']).toBe('FAQPage');
    expect(serialized.mainEntity).toHaveLength(2);
    expect(serialized.mainEntity[1]['@type']).toBe('Question');
    expect(serialized.mainEntity[1].acceptedAnswer['@type']).toBe('Answer');
  });

  it('returns null FAQPage when post has no FAQ section', () => {
    expect(buildFaqSchema('<p>Artigo sem perguntas frequentes.</p>')).toBeNull();
  });

  it('emits valid BreadcrumbList JSON-LD with sequential positions', () => {
    const breadcrumb = buildBreadcrumbSchema([
      { name: 'Início', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: samplePost.title, path: `/blog/${samplePost.slug}` },
    ]);
    const serialized = JSON.parse(JSON.stringify(breadcrumb));
    expect(serialized['@type']).toBe('BreadcrumbList');
    expect(serialized.itemListElement).toHaveLength(3);
    expect(serialized.itemListElement[2].position).toBe(3);
    expect(serialized.itemListElement[2].item).toBe(`${SITE_ORIGIN}/blog/${samplePost.slug}`);
  });
});
