/**
 * Escolhe, de forma determinística, o nicho de widget mais contextual para um
 * post do blog a partir de slug, título e nome da categoria.
 *
 * Slugs de nicho = os mesmos cadastrados no Painel de Gestão
 * (Dashboard-Meu-Destino/src/pages/widgets/WidgetForm.tsx, WIDGET_NICHES):
 * - equipamentos        -> Airalo (eSIM)
 * - aluguel-veiculos    -> DiscoverCars
 * - destinos            -> Kiwitaxi (transfer)
 * - passeios-atracoes   -> Tiqets
 * - pacotes-viagem      -> Aviasales (padrão)
 *
 * A ordem das regras é a prioridade: a primeira que casar vence.
 */
export type PostWidgetNiche =
  | 'equipamentos'
  | 'aluguel-veiculos'
  | 'destinos'
  | 'passeios-atracoes'
  | 'pacotes-viagem';

export interface PostWidgetNicheInput {
  slug?: string | null;
  title?: string | null;
  category?: string | null;
}

/** minúsculas, sem acentos, hífens/underscores viram espaço. */
function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const RULES: { niche: PostWidgetNiche; pattern: RegExp }[] = [
  // eSIM / chip / internet
  { niche: 'equipamentos', pattern: /\besim\b|\bchips?\b|\binternet\b/ },
  // aluguel de carro / carro
  { niche: 'aluguel-veiculos', pattern: /\baluguel de carros?\b|\bcarros?\b|\bveiculos?\b/ },
  // transfer / aeroporto / deslocamento
  { niche: 'destinos', pattern: /\btransfers?\b|\baeroportos?\b|\bdeslocamentos?\b/ },
  // passeio / atrações / roteiro / o que fazer / experiências
  {
    niche: 'passeios-atracoes',
    pattern: /\bpasseios?\b|\batracoes\b|\batracao\b|\broteiros?\b|\bo que fazer\b|\bexperiencias?\b/,
  },
];

export function resolvePostWidgetNiche(input: PostWidgetNicheInput): PostWidgetNiche {
  const haystack = normalize(
    [input.slug, input.title, input.category].filter(Boolean).join(' '),
  );
  for (const rule of RULES) {
    if (rule.pattern.test(haystack)) return rule.niche;
  }
  return 'pacotes-viagem';
}
