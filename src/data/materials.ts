export interface MaterialFaq {
  question: string;
  answer: string;
}

export interface MaterialLink {
  label: string;
  to: string;
}

export interface Material {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  cardSummary: string;
  pdfPath: string;
  downloadName: string;
  pages: number;
  intro: string[];
  contents: string[];
  howToUse?: string;
  faq: MaterialFaq[];
  related: MaterialLink[];
}

export const MATERIALS_BASE_PATH = '/materiais-gratuitos';

export const materials: Material[] = [
  {
    slug: 'checklist-de-viagem',
    title: 'Checklist de viagem para imprimir',
    seoTitle: 'Checklist de viagem para imprimir grátis (PDF) | Guia Meu Destino',
    seoDescription:
      'Checklist de viagem gratuito em PDF para imprimir: o que resolver antes de reservar, documentos, saúde, mala, celular e o dia da saída. Download direto, sem cadastro.',
    cardSummary:
      'Mala, documentos, saúde, celular e o dia da saída, para qualquer viagem.',
    pdfPath: '/downloads/checklist-de-viagem-guia-meu-destino.pdf',
    downloadName: 'checklist-de-viagem-guia-meu-destino.pdf',
    pages: 3,
    intro: [
      'O checklist de viagem do Guia Meu Destino é um PDF gratuito de 3 páginas, feito para imprimir e marcar item por item. Ele organiza a preparação em etapas: antes de reservar, documentos e reservas, saúde, mala, celular e mapas, a véspera e o dia da saída.',
      'Há também listas curtas para camping e para viagens com crianças ou pessoas mais velhas, além de linhas para anotações.',
    ],
    contents: [
      'Antes de reservar: prioridades do grupo, escolha da base, acessos, refeições incluídas, cancelamento e orçamento por partes.',
      'Documentos e reservas: identificação, comprovantes, confirmação por escrito do que está incluído nos passeios e contato de uma pessoa de confiança.',
      'Saúde e cuidados pessoais: medicamentos de uso contínuo, primeiros socorros e necessidades informadas à hospedagem.',
      'Mala e roupas: camadas para mudança de tempo, calçado já usado e bagagem de mão.',
      'Celular, mapas e organização digital: mapas offline, bateria e internet em viagem internacional.',
      'Na véspera e no dia da saída.',
      'Se a viagem for de camping; se viajar com crianças ou pessoas mais velhas; na volta.',
      'Espaço para anotações.',
    ],
    howToUse:
      'Imprima em A4 ou abra no celular e vá marcando. Risque o que não se aplica ao seu destino e use as linhas em branco para itens específicos do grupo.',
    faq: [
      {
        question: 'O checklist serve para qualquer viagem?',
        answer:
          'Sim. Ele foi montado para viagens em geral, no Brasil ou no exterior. Itens que dependem do destino, como exigências de entrada em viagem internacional, aparecem como lembrete para conferir com antecedência, e não como regra fixa.',
      },
      {
        question: 'Preciso me cadastrar para baixar?',
        answer: 'Não. O download é direto e gratuito.',
      },
      {
        question: 'Posso compartilhar o PDF?',
        answer:
          'Sim. Pode compartilhar e imprimir livremente, mantendo o crédito e o link para o Guia Meu Destino.',
      },
      {
        question: 'O checklist substitui a confirmação com a hospedagem ou a companhia?',
        answer:
          'Não. Regras, documentos exigidos e condições de serviços mudam; confirme com os responsáveis antes de viajar.',
      },
    ],
    related: [
      {
        label: 'Primeiro acampamento: o que levar e como organizar duas noites',
        to: '/blog/primeiro-acampamento-o-que-levar-duas-noites',
      },
      {
        label: 'Camping com crianças: como planejar a primeira noite em família',
        to: '/blog/camping-com-criancas-primeira-noite-em-familia',
      },
      {
        label: 'Vale a pena alugar carro na viagem? Como comparar o custo total',
        to: '/blog/vale-pena-alugar-carro-viagem-custo-total',
      },
      {
        label: 'eSIM para viagem internacional: como escolher',
        to: '/blog/esim-viagem-internacional-como-escolher',
      },
      {
        label: 'Viagem de bem-estar: como escolher a hospedagem',
        to: '/blog/viagem-bem-estar-escolher-hospedagem',
      },
    ],
  },
  {
    slug: 'carnaval-2027-serra-da-mantiqueira',
    title: 'Carnaval 2027 tranquilo na Serra da Mantiqueira: roteiro de 4 dias',
    seoTitle:
      'Carnaval 2027 na Serra da Mantiqueira: roteiro de 4 dias em PDF | Guia Meu Destino',
    seoDescription:
      'Roteiro gratuito em PDF do Carnaval 2027 na Serra da Mantiqueira, de 6 a 9 de fevereiro: Santo Antônio do Pinhal, São Bento do Sapucaí ou Monte Verde, com perguntas antes de reservar.',
    cardSummary:
      'Roteiro de 4 dias, de 6 a 9 de fevereiro, com três bases para escolher.',
    pdfPath: '/downloads/carnaval-2027-serra-da-mantiqueira-guia-meu-destino.pdf',
    downloadName: 'carnaval-2027-serra-da-mantiqueira-guia-meu-destino.pdf',
    pages: 3,
    intro: [
      'Para um Carnaval 2027 tranquilo na Serra da Mantiqueira, a proposta é escolher uma base e ficar nela. Este PDF gratuito de 3 páginas traz o roteiro de sábado, 6 de fevereiro, a terça, 9 de fevereiro de 2027, e compara Santo Antônio do Pinhal, São Bento do Sapucaí e Monte Verde.',
      'Também inclui as perguntas para fazer antes de reservar, uma tabela para o grupo e um orçamento por partes para preencher com as suas cotações.',
    ],
    contents: [
      'A ideia do roteiro e a data da terça-feira de Carnaval (9 de fevereiro de 2027).',
      'Três bases lado a lado: Santo Antônio do Pinhal (descansar), São Bento do Sapucaí (fim de semana rural) e Monte Verde (opções a pé).',
      'Roteiro dia a dia com espaço para a chuva e linhas para anotar o plano de cada dia.',
      'O que perguntar antes de reservar, inclusive para quem viaja com pessoa idosa ou crianças.',
      'Tabela do grupo e orçamento por partes, sem preços: você preenche.',
      'Perguntas frequentes e checklist rápido para a mala.',
    ],
    faq: [
      {
        question: 'Quando é o Carnaval 2027?',
        answer:
          'A terça-feira de Carnaval cai em 9 de fevereiro de 2027. O roteiro do PDF cobre de 6 a 9 de fevereiro.',
      },
      {
        question: 'Qual base escolher?',
        answer:
          'Santo Antônio do Pinhal é a base mais simples para descansar; São Bento do Sapucaí combina artesanato e paisagem rural; Monte Verde oferece mais opções para encaixar um passeio mesmo com tempo instável.',
      },
      {
        question: 'Dá para conhecer as três cidades no mesmo feriado?',
        answer:
          'Para uma viagem de descanso, uma base rende mais. Se quiser visitar outra cidade, escolha só um bate-volta e decida pelo trajeto real a partir da pousada.',
      },
      {
        question: 'O PDF traz preços ou a programação do Carnaval?',
        answer:
          'Não. O orçamento é uma tabela para você preencher com as suas cotações. Confira o calendário local e pergunte à pousada sobre eventos nas imediações antes de reservar.',
      },
    ],
    related: [
      {
        label: 'Carnaval 2027 tranquilo na Serra da Mantiqueira: onde ficar e roteiro',
        to: '/blog/carnaval-2027-tranquilo-serra-da-mantiqueira',
      },
      {
        label: 'Poços de Caldas para descansar: roteiro de três dias',
        to: '/blog/pocos-de-caldas-descansar-roteiro-3-dias',
      },
      {
        label: 'Vale a pena alugar carro na viagem? Como comparar o custo total',
        to: '/blog/vale-pena-alugar-carro-viagem-custo-total',
      },
    ],
  },
  {
    slug: 'ferias-de-janeiro-2027',
    title: 'Férias de janeiro de 2027: planejador de viagem',
    seoTitle: 'Férias de janeiro de 2027: planejador de viagem em PDF grátis | Guia Meu Destino',
    seoDescription:
      'Planejador gratuito em PDF para as férias de janeiro de 2027: compare Bonito, Petrópolis e Poços de Caldas e organize prioridades, reservas, plano para chuva e orçamento.',
    cardSummary:
      'Caderno para comparar Bonito, Petrópolis e Poços de Caldas e organizar reservas, chuva e orçamento.',
    pdfPath: '/downloads/ferias-de-janeiro-2027-planejador-guia-meu-destino.pdf',
    downloadName: 'ferias-de-janeiro-2027-planejador-guia-meu-destino.pdf',
    pages: 5,
    intro: [
      'O planejador das férias de janeiro de 2027 é um PDF gratuito de 5 páginas para decidir com calma o tipo de viagem e organizar o roteiro. Ele compara três guias publicados no blog: Bonito (natureza, 4 dias completos), Petrópolis (museus e história, 3 dias completos) e Poços de Caldas (descanso, 3 dias completos).',
      'Também traz tabelas para prioridades do grupo, reservas, plano para chuva e orçamento por partes.',
    ],
    contents: [
      'Tabela de prioridades: a experiência indispensável de cada viajante e os cuidados do grupo.',
      'Três jeitos de passar as férias de janeiro, lado a lado.',
      'Bonito: reservas antes do roteiro (voucher único, orçamento discriminado, Taxa de Conservação Ambiental e transporte) e os quatro dias sugeridos.',
      'Petrópolis: calendário do Museu Imperial, fechamento às segundas, gratuidade aos domingos e os três dias de museus.',
      'Poços de Caldas: jardins e patrimônio do Centro, Thermas Antônio Carlos e a mostra temporária, e o último dia livre.',
      'Tabelas de reservas e orçamento por partes, para preencher com as suas cotações.',
    ],
    faq: [
      {
        question: 'Qual destino escolher para janeiro?',
        answer:
          'Depende do grupo. Bonito combina com quem quer natureza e aceita organizar reservas de passeios com antecedência; Petrópolis, com quem prefere museus e história; Poços de Caldas, com quem quer descanso com pausas reais.',
      },
      {
        question: 'Preciso reservar os passeios de Bonito antes de viajar?',
        answer:
          'A Secretaria de Turismo de Bonito informa que o sistema de voucher único controla o número de visitantes nos atrativos. Ter quarto reservado não significa ter vaga no passeio desejado, então vale consultar as agências locais antes de fechar o roteiro.',
      },
      {
        question: 'O Museu Imperial abre às segundas?',
        answer:
          'O Museu Imperial informa funcionamento de terça a domingo e fechamento às segundas-feiras, com exceções em datas específicas. Reconfirme no canal oficial antes de viajar.',
      },
      {
        question: 'O planejador traz preços?',
        answer:
          'Não. As tabelas de orçamento ficam em branco para você anotar as suas cotações.',
      },
    ],
    related: [
      {
        label: 'Bonito nas férias de janeiro de 2027: roteiro e reservas',
        to: '/blog/bonito-janeiro-2027-roteiro-reservas',
      },
      {
        label: 'Petrópolis nas férias de verão: roteiro de três dias com museus',
        to: '/blog/petropolis-ferias-verao-roteiro-3-dias-museus',
      },
      {
        label: 'Poços de Caldas para descansar: roteiro de três dias',
        to: '/blog/pocos-de-caldas-descansar-roteiro-3-dias',
      },
    ],
  },
];

export function findMaterial(slug: string | undefined): Material | undefined {
  return materials.find((material) => material.slug === slug);
}
