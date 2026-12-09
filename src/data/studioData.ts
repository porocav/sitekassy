export const STUDIO_ASSETS = {
  logo: '/assets/aistudio/logo_kassy_transparent.png',
  kassyPortrait: '/assets/aistudio/Kassy_e945b881.png',
  heroEditorial: '/src/assets/images/hero_brow_editorial_1796759137062.jpg',
  laminationMacro: '/src/assets/images/brow_lamination_macro_1796759139015.jpg',
  designPrecision: '/src/assets/images/brow_design_precision_1796759140069.jpg',
  spaBotanical: '/src/assets/images/brow_spa_botanical_1796759142102.jpg',
  facialGlow: '/src/assets/images/facial_glow_portrait_1796759143512.jpg',
  studioInterior: '/src/assets/images/studio_interior_warm_1796759143910.jpg',
} as const;

export interface Protocol {
  id: string;
  code: string;
  title: string;
  tagline: string;
  description: string;
  duration: string;
  durability: string;
  priceFormatted: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  idealFor: string;
  steps: string[];
  postCare: string[];
}

export interface TransformationCase {
  id: string;
  number: string;
  label: string;
  title: string;
  protocolName: string;
  duration: string;
  maintenance: string;
  challenge: string;
  approach: string;
  outcome: string;
  clientQuote: string;
  clientName: string;
  src: string;
  alt: string;
  objectPosition: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  name: string;
  ageOrRole: string;
  service: string;
  channel: 'WhatsApp' | 'Instagram';
  quote: string;
  photo: string;
  photoAlt: string;
  objectPosition?: string;
}

export const STUDIO_INFO = {
  brandName: 'Kassy Araújo',
  subtitle: 'Designer de Sobrancelhas & Estética Facial',
  addressLine1: 'Av. República do Líbano, 1420 — Sala 604',
  addressLine2: 'Jardins · São Paulo — SP',
  phoneDisplay: '(81) 98773-5295',
  whatsappDigits: '5581987735295',
  email: 'contato@kassyaraujo.com.br',
  instagram: '@kassy_araujodesigner',
  instagramUrl: 'https://www.instagram.com/kassy_araujodesigner/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Republica+do+Libano,+1420,+Jardins,+Sao+Paulo',
  guaranteeNote:
    'Você aprova todo o mapeamento no espelho antes de qualquer remoção.',
  hours: [
    { day: 'Terça a Sexta', time: '09h00 – 19h30' },
    { day: 'Sábado', time: '09h00 – 16h00' },
    { day: 'Domingo e Segunda', time: 'Fechado' },
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Sobre Kassy', href: '#sobre' },
  { label: 'Dúvidas', href: '#duvidas' },
] as const;

export const QUICK_PROOF_STATS = [
  {
    value: '8+ anos',
    label: 'de prática dedicada ao visagismo e saúde dos fios',
  },
  {
    value: '+2.400',
    label: 'clientes atendidas com hora marcada e biossegurança',
  },
  {
    value: '4,98 / 5',
    label: 'avaliação média em relatos verificados no WhatsApp e Instagram',
  },
] as const;

export const PROTOCOLS: Protocol[] = [
  {
    id: 'design-personalizado',
    code: '01',
    title: 'Design Personalizado',
    tagline: 'Simetria suave alinhada às proporções do seu rosto',
    description:
      'Mapeamento visagista aprovado por você no espelho, limpeza gentil com pinça cirúrgica, compressa de camomila e sérum nutritivo.',
    duration: '50 min',
    durability: '20 a 30 dias',
    priceFormatted: 'A partir de R$ 95',
    image: STUDIO_ASSETS.designPrecision,
    imageAlt: 'Design personalizado de sobrancelhas com pinça cirúrgica e escovinha',
    objectPosition: '50% 42%',
    idealFor:
      'Mulheres que desejam expressão descansada, arco limpo e preservação dos fios naturais.',
    steps: [
      'Higienização facial suave com espuma botânica',
      'Mapeamento visagista aprovado no espelho',
      'Epilação de precisão respeitando fios em crescimento',
      'Compressa fria de camomila e finalização com pantenol',
    ],
    postCare: [
      'Evitar sol intenso e sauna nas primeiras 24 horas',
      'Escovar os fios diariamente no sentido natural',
    ],
  },
  {
    id: 'design-henna-natural',
    code: '02',
    title: 'Design com Henna',
    tagline: 'Preenchimento suave em degradê sem aspecto marcado',
    description:
      'Une o mapeamento visagista completo à aplicação estratégica de henna orgânica ajustada ao seu subtom para disfarçar falhas.',
    duration: '60 min',
    durability: '7 a 12 dias na pele',
    priceFormatted: 'A partir de R$ 125',
    image: STUDIO_ASSETS.heroEditorial,
    imageAlt: 'Sobrancelhas definidas com henna suave e efeito natural',
    objectPosition: '50% 26%',
    idealFor:
      'Preencher pequenas falhas para a rotina ou eventos mantendo início delicado e translúcido.',
    steps: [
      'Preparação de pH da pele para fixação uniforme',
      'Design personalizado completo com visagismo',
      'Colorimetria personalizada para o tom da pele e cabelo',
      'Aplicação em camadas finas com efeito sombra leve',
    ],
    postCare: [
      'Não usar sabonetes adstringentes sobre o arco por 12 horas',
      'Evitar demaquilante bifásico na área pigmentada',
    ],
  },
  {
    id: 'brow-lamination',
    code: '03',
    title: 'Brow Lamination',
    tagline: 'Fios alinhados, volume elegante e toque macio por semanas',
    description:
      'Realinhamento temporário da direção dos fios com efeito encorpado, design visagista e nutrição profunda com queratina vegetal.',
    duration: '75 min',
    durability: '45 a 60 dias',
    priceFormatted: 'A partir de R$ 190',
    image: STUDIO_ASSETS.laminationMacro,
    imageAlt: 'Detalhe de Brow Lamination com fios macios, alinhados e pele hidratada',
    objectPosition: '50% 35%',
    idealFor:
      'Fios rebeldes ou caídos e para quem busca praticidade ao acordar com sobrancelhas prontas.',
    steps: [
      'Análise de espessura e porosidade dos fios',
      'Direcionamento orgânico com tempo controlado',
      'Neutralização suave e design sem afinar o arco',
      'Banho nutritivo de peptídeos e queratina vegetal',
    ],
    postCare: [
      'Manter os fios secos durante as primeiras 24 horas',
      'Aplicar sérum hidratante noturno 3 vezes por semana',
    ],
  },
  {
    id: 'spa-sobrancelhas',
    code: '04',
    title: 'Spa das Sobrancelhas',
    tagline: 'Argiloterapia calmante e regeneração folicular sem vermelhidão',
    description:
      'Esfoliação enzimática leve, máscara calmante de argila branca, design visagista, massagem relaxante e sérum botânico.',
    duration: '65 min',
    durability: '30 dias',
    priceFormatted: 'A partir de R$ 145',
    image: STUDIO_ASSETS.spaBotanical,
    imageAlt: 'Ativos botânicos calmantes e escovinhas do Spa das Sobrancelhas',
    objectPosition: '50% 50%',
    idealFor:
      'Peles sensíveis, fios ressecados e quem busca sair do estúdio sem qualquer irritação.',
    steps: [
      'Dupla limpeza com água micelar termal calmante',
      'Esfoliação suave para oxigenação dos folículos',
      'Máscara de argila branca com óleos botânicos',
      'Design personalizado e massagem supraorbital',
    ],
    postCare: [
      'Pausar esfoliantes caseiros por 7 dias após a visita',
      'Manter hidratação diária com sérum nutritivo',
    ],
  },
  {
    id: 'reconstrucao-fios',
    code: '05',
    title: 'Reconstrução de Fios',
    tagline: 'Estímulo progressivo para sobrancelhas afinadas ou com falhas',
    description:
      'Protocolo com ativos bioestimulantes, microestímulo superficial confortável, reserva de fios jovens e acompanhamento evolutivo.',
    duration: '60 min',
    durability: 'Ciclo de 3 a 4 sessões',
    priceFormatted: 'A partir de R$ 170',
    image: STUDIO_ASSETS.studioInterior,
    imageAlt: 'Sala privativa do estúdio Kassy Araújo preparada para terapia de reconstrução',
    objectPosition: '50% 52%',
    idealFor:
      'Sobrancelhas afinadas por pinçagem excessiva ao longo dos anos ou queda localizada.',
    steps: [
      'Avaliação folicular e registro fotográfico de evolução',
      'Detox botânico e preparação da pele',
      'Infusão de sérum com biotina e peptídeos fortalecedores',
      'Alinhamento conservador preservando 100% dos fios novos',
    ],
    postCare: [
      'Não utilizar pinça em casa entre os atendimentos',
      'Aplicar tônico noturno conforme orientação individual',
    ],
  },
  {
    id: 'estetica-glow-facial',
    code: '06',
    title: 'Estética & Glow Facial',
    tagline: 'Hidratação profunda, drenagem suave e viço imediato',
    description:
      'Limpeza facial delicada, peeling enzimático de baixa reatividade, drenagem linfática manual e máscara de ácido hialurônico.',
    duration: '70 min',
    durability: 'Viço imediato e contínuo',
    priceFormatted: 'A partir de R$ 210',
    image: STUDIO_ASSETS.facialGlow,
    imageAlt: 'Pele luminosa, hidratada e serena após cuidado facial no estúdio',
    objectPosition: '50% 24%',
    idealFor:
      'Peles desidratadas, cansadas ou preparo delicado antes de compromissos e eventos.',
    steps: [
      'Higienização aromática com toalha morna',
      'Peeling enzimático gentil sem descamação agressiva',
      'Drenagem facial escultural e liberação de tensão',
      'Máscara calmante de camomila e ácido hialurônico',
    ],
    postCare: [
      'Usar proteção solar diariamente',
      'Evitar ácidos renovadores por 5 dias',
    ],
  },
];

export const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: 'case-1',
    number: '01',
    label: 'Brow Lamination',
    title: 'Fios desalinhados em arco cheio, leve e escovado',
    protocolName: 'Brow Lamination',
    duration: '75 min',
    maintenance: '45 a 60 dias',
    challenge:
      'Fios naturais crescendo para baixo, fechando a expressão e criando sensação de falhas no início.',
    approach:
      'Emoliência suave com tempo controlado, direcionamento ascendente e banho de queratina vegetal.',
    outcome:
      'Olhar aberto, fios maleáveis ao toque e praticidade todas as manhãs em menos de um minuto.',
    clientQuote:
      'Acordo com a sobrancelha praticamente pronta, sem ficar rígida ou artificial.',
    clientName: 'Mariana Vasconcelos · 31 anos',
    src: STUDIO_ASSETS.laminationMacro,
    alt: 'Resultado de Brow Lamination com fios naturais alinhados e macios',
    objectPosition: '50% 34%',
  },
  {
    id: 'case-2',
    number: '02',
    label: 'Design Visagista',
    title: 'Equilíbrio do olhar respeitando a estrutura do rosto',
    protocolName: 'Design Personalizado',
    duration: '50 min',
    maintenance: '20 a 30 dias',
    challenge:
      'Assimetria entre os dois arcos após anos de remoção sem medição profissional.',
    approach:
      'Mapeamento visagista aprovado no espelho, pinçagem cirúrgica conservadora e reserva de fios em crescimento.',
    outcome:
      'Expressão naturalmente mais descansada, simétrica e fiel às linhas do próprio rosto.',
    clientQuote:
      'Pela primeira vez senti que o desenho foi feito para mim, e não copiado de um molde.',
    clientName: 'Larissa Nogueira · 28 anos',
    src: STUDIO_ASSETS.heroEditorial,
    alt: 'Resultado de Design Personalizado destacando simetria e leveza',
    objectPosition: '50% 27%',
  },
  {
    id: 'case-3',
    number: '03',
    label: 'Spa & Glow Facial',
    title: 'Conforto imediato e viço natural para pele sensível',
    protocolName: 'Spa & Glow Facial',
    duration: '70 min',
    maintenance: '30 dias',
    challenge:
      'Vermelhidão recorrente após epilações tradicionais e pele opaca ao redor dos olhos.',
    approach:
      'Dupla limpeza botânica, argiloterapia de camomila, drenagem manual e ácido hialurônico.',
    outcome:
      'Sobrancelhas limpas com pele calma desde a saída do estúdio e luminosidade suave.',
    clientQuote:
      'Nunca mais saí com a pele marcada — virou meu momento mensal de cuidado.',
    clientName: 'Beatriz Monteiro · 36 anos',
    src: STUDIO_ASSETS.facialGlow,
    alt: 'Pele calma, hidratada e sobrancelhas desenhadas após atendimento',
    objectPosition: '50% 24%',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Avaliação do rosto',
    duration: '10 min',
    description:
      'Conversa tranquila para entender seu estilo e leitura visagista da estrutura óssea, simetria e direção dos fios.',
    detail: 'Você aprova o traçado no espelho antes de qualquer remoção.',
  },
  {
    number: '02',
    title: 'Design & técnica sob medida',
    duration: '35 a 55 min',
    description:
      'Execução delicada na pinça cirúrgica, henna translúcida ou Brow Lamination com ativos botânicos que respeitam sua pele.',
    detail: 'Atendimento individual em sala silenciosa e climatizada.',
  },
  {
    number: '03',
    title: 'Cuidados pós-sessão',
    duration: 'Rotina em casa',
    description:
      'Finalização calmante com camomila e pantenol, mais orientação simples para manter os fios cheios até a próxima visita.',
    detail: 'Suporte direto pelo WhatsApp para qualquer dúvida pós-atendimento.',
  },
];

export const PROFESSIONAL_CREDENTIALS = {
  certifications: [
    'Especialização em Visagismo Aplicado ao Olhar',
    'Formação em Brow Lamination & Terapia Folicular',
    'Protocolos Faciais Calmantes para Peles Sensíveis',
  ],
  biosafety: [
    'Instrumentais em aço cirúrgico esterilizados em autoclave a cada cliente',
    'Materiais descartáveis individuais abertos na sua frente',
  ],
  products: [
    'Ativos botânicos livres de parabenos (camomila, pantenol, queratina vegetal e biotina)',
    'Pigmentos orgânicos de henna testados dermatologicamente',
  ],
} as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Camila Andrade',
    ageOrRole: '32 anos · Arquiteta',
    service: 'Design & Reconstrução',
    channel: 'WhatsApp',
    quote:
      '“Kassy, em 4 sessões minhas falhas fecharam de verdade. Hoje só passo a escovinha de manhã e já me sinto pronta.”',
    photo: STUDIO_ASSETS.heroEditorial,
    photoAlt: 'Camila com sobrancelhas naturais e bem desenhadas',
    objectPosition: '50% 24%',
  },
  {
    id: 'test-2',
    name: 'Mariana Vasconcelos',
    ageOrRole: '31 anos · Dermatologista',
    service: 'Brow Lamination',
    channel: 'Instagram',
    quote:
      '“Biossegurança impecável e naturalidade real. O lamination durou quase oito semanas sem endurecer nem ressecar os fios.”',
    photo: STUDIO_ASSETS.laminationMacro,
    photoAlt: 'Detalhe real de Brow Lamination com toque natural',
    objectPosition: '50% 34%',
  },
  {
    id: 'test-3',
    name: 'Beatriz Monteiro',
    ageOrRole: '36 anos · Empresária',
    service: 'Spa & Glow Facial',
    channel: 'WhatsApp',
    quote:
      '“Tenho pele muito sensível e é o único lugar de onde saio sem nenhuma vermelhidão — só com a pele descansada e luminosa.”',
    photo: STUDIO_ASSETS.facialGlow,
    photoAlt: 'Beatriz com pele iluminada após Spa das Sobrancelhas',
    objectPosition: '50% 22%',
  },
  {
    id: 'test-4',
    name: 'Larissa Nogueira',
    ageOrRole: '28 anos · Advogada',
    service: 'Design com Henna',
    channel: 'Instagram',
    quote:
      '“Mostrou todo o mapeamento no espelho antes de começar e acertou exatamente o tom suave que eu procurava.”',
    photo: STUDIO_ASSETS.designPrecision,
    photoAlt: 'Atendimento delicado de design de sobrancelhas no estúdio',
    objectPosition: '50% 42%',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    number: '01.',
    question: 'Dói fazer o design, henna ou Brow Lamination?',
    answer:
      'Não. Trabalhamos com pinçagem precisa, emoliência suave e compressas calmantes de camomila para tornar a sessão confortável mesmo em peles reativas. No Brow Lamination e no Spa você apenas sente o toque leve dos pincéis e escovinhas.',
  },
  {
    id: 'faq-2',
    number: '02.',
    question: 'Quanto tempo dura o atendimento e o resultado?',
    answer:
      'As sessões duram entre 50 e 75 minutos, sem pressa. O Design Personalizado mantém o formato limpo por 20 a 30 dias; a Henna suave dura de 7 a 12 dias na pele; e o Brow Lamination permanece alinhado por 45 a 60 dias.',
  },
  {
    id: 'faq-3',
    number: '03.',
    question: 'Quais são os cuidados necessários após o atendimento?',
    answer:
      'Nas primeiras 24 horas evite sauna, sol direto e vapor excessivo. Em casos de Brow Lamination ou henna, mantenha o arco seco no primeiro dia, evite demaquilantes bifásicos sobre os fios e aplique o sérum hidratante indicado à noite.',
  },
  {
    id: 'faq-4',
    number: '04.',
    question: 'Quantas sessões preciso para alinhar ou preencher falhas?',
    answer:
      'Logo na primeira visita você já sai com o desenho harmônico e alinhado. Para recuperação de sobrancelhas afinadas por pinçagem antiga, acompanhamos o ciclo natural de crescimento ao longo de 3 a 4 sessões mensais.',
  },
  {
    id: 'faq-5',
    number: '05.',
    question: 'Preciso levar algo ou fazer algum preparo antes de ir?',
    answer:
      'Não precisa levar nada — todo o material é individual e fornecido no estúdio. Pedimos apenas que evite mexer nos fios com pinça por 10 dias antes da visita, pause ácidos faciais ao redor dos olhos por 5 dias e venha sem maquiagem na região, se possível.',
  },
];
