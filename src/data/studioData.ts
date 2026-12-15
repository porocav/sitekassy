export const STUDIO_ASSETS = {
  logo: '/assets/aistudio/logo_kassy_transparent.png',
  kassyPortrait: '/assets/aistudio/Kassy_e945b881.png',
  heroKassyPro: '/assets/aistudio/Kassy_perfil_33308edb.jpeg',
  kassyWorking: '/assets/aistudio/Kassy_trabalhando_119ff1c1.jpeg',
  kassyMeasuring: '/assets/aistudio/Kassy_trabalhando_2_615e8374.jpeg',
  hennaPrecision: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_14.42.02_c46f6419.jpeg',
  editorialMakeup: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_14.42.38_4db5b87e.jpeg',
  clientNaturalSmile: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_14.45.37_cf3c77a4.jpeg',
  clientDefinedBrows: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_14.47.56_469c8e87.jpeg',
  clientCurlyBrows: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_15.06.56_88d43525.jpeg',
  menBefore: '/assets/aistudio/Antes_Homem_641a567a.jpeg',
  menAfterFront: '/assets/aistudio/Depois_Homem_18dbeacb.jpeg',
  menAfterProfile: '/assets/aistudio/Depois_homem_perfil_929c5a2b.jpeg',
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
  imageClassName?: string;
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
  maintenanceNote?: string;
  challenge: string;
  approach: string;
  outcome: string;
  clientQuote: string;
  clientName: string;
  beforeSrc?: string;
  beforeTransform?: string;
  afterTransform?: string;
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
  addressLine1: 'Estrada dos Remédios, 2123 — Loja 02',
  addressLine2: 'Madalena · Recife — PE',
  phoneDisplay: '(81) 98773-5295',
  whatsappDigits: '5581987735295',
  email: 'kassiellearaujo09@gmail.com',
  instagram: '@kassy_araujodesigner',
  instagramUrl: 'https://www.instagram.com/kassy_araujodesigner/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Estrada+dos+Remedios,+2123,+Loja+02,+Madalena,+Recife+-+PE',
  guaranteeNote:
    'Você aprova todo o mapeamento no espelho antes de qualquer remoção.',
  hours: [
    { day: 'Terça a Sexta', time: '09h - 18h00' },
    { day: 'Sábado', time: '09h - 16h00' },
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

export const PROTOCOLS: Protocol[] = [
  {
    id: 'design-personalizado',
    code: '01',
    title: 'Design Personalizado',
    tagline: 'Simetria suave alinhada às proporções do seu rosto',
    description:
      'Mapeamento visagista aprovado por você no espelho, limpeza gentil com pinça cirúrgica, compressa de camomila e sérum nutritivo.',
    duration: '40 min',
    durability: '05 a 10 dias',
    priceFormatted: 'A partir de R$ 95',
    image: STUDIO_ASSETS.kassyMeasuring,
    imageAlt: 'Kassy Araújo realizando medição e design personalizado de sobrancelhas com precisão',
    objectPosition: '50% 42%',
    imageClassName: 'scale-[1.18] origin-[48%_44%]',
    idealFor:
      'Pessoas que desejam expressão descansada, arco limpo e preservação dos fios naturais.',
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
    duration: '50 min',
    durability: '05 a 10 dias na pele',
    priceFormatted: 'A partir de R$ 125',
    image: STUDIO_ASSETS.hennaPrecision,
    imageAlt: 'Aplicação precisa de design com henna em sobrancelhas no estúdio Kassy Araújo',
    objectPosition: '50% 34%',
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
    duration: '60 min',
    durability: '45 a 60 dias',
    priceFormatted: 'A partir de R$ 190',
    image: STUDIO_ASSETS.clientDefinedBrows,
    imageAlt: 'Cliente com sobrancelhas alinhadas, volumosas e naturais após atendimento',
    objectPosition: '50% 20%',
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
    id: 'design-masculino',
    code: '04',
    title: 'Design Masculino',
    tagline: 'Limpeza discreta que preserva a força e a naturalidade dos fios',
    description:
      'Remoção estratégica de excessos entre as sobrancelhas e contorno superior, mantendo o desenho reto, natural e sem aspecto afinado.',
    duration: '30 min',
    durability: '05 a 10 dias',
    priceFormatted: 'A partir de R$ 85',
    image: STUDIO_ASSETS.menAfterProfile,
    imageAlt: 'Resultado natural de design de sobrancelhas masculino visto de perfil',
    objectPosition: '50% 24%',
    idealFor:
      'Homens que buscam olhar mais limpo e descansado mantendo 100% da naturalidade masculina.',
    steps: [
      'Alinhamento respeitando o desenho natural do rosto masculino',
      'Limpeza pontual na glabela e excessos laterais',
      'Aparagem uniforme de fios mais longos sem falhas',
      'Loção calmante pós-epilação sem brilho ou resíduo',
    ],
    postCare: [
      'Evitar exposição solar intensa logo após a sessão',
      'Manter hidratação leve na região',
    ],
  },
  {
    id: 'spa-sobrancelhas',
    code: '05',
    title: 'Spa & Reconstrução',
    tagline: 'Argiloterapia calmante e estímulo para fios afinados',
    description:
      'Higienização botânica, esfoliação enzimática suave, ativos fortalecedores e design conservador sem vermelhidão.',
    duration: '55 min',
    durability: '05 a 10 dias',
    priceFormatted: 'A partir de R$ 155',
    image: STUDIO_ASSETS.kassyWorking,
    imageAlt: 'Kassy Araújo realizando atendimento cuidadoso de reconstrução e spa das sobrancelhas',
    objectPosition: '50% 40%',
    imageClassName: 'scale-[1.16] origin-[46%_42%]',
    idealFor:
      'Peles sensíveis, fios enfraquecidos por pinçagem antiga e quem busca recuperar densidade.',
    steps: [
      'Dupla limpeza calmante e registro evolutivo dos fios',
      'Esfoliação enzimática leve para oxigenação folicular',
      'Infusão de sérum com biotina, pantenol e peptídeos',
      'Alinhamento conservador preservando todos os fios novos',
    ],
    postCare: [
      'Não utilizar pinça em casa entre os atendimentos',
      'Aplicar tônico nutritivo noturno conforme orientação',
    ],
  },
  {
    id: 'estetica-olhar-editorial',
    code: '06',
    title: 'Estética & Produção do Olhar',
    tagline: 'Preparo facial iluminado e definição marcante para ocasiões',
    description:
      'Cuidado de pele, design completo e acabamento refinado do olhar para ensaios fotográficos, eventos e compromissos especiais.',
    duration: '60 min',
    durability: 'Evento e pós-cuidado',
    priceFormatted: 'A partir de R$ 210',
    image: STUDIO_ASSETS.editorialMakeup,
    imageAlt: 'Olhar e sobrancelhas perfeitamente definidos em produção editorial artística',
    objectPosition: '50% 22%',
    idealFor:
      'Eventos, fotos e clientes que querem união entre pele radiante e sobrancelhas impecáveis.',
    steps: [
      'Higienização facial e hidratação profunda iluminadora',
      'Design personalizado harmonizado à maquiagem',
      'Acabamento em alta definição de sobrancelhas e olhar',
      'Fixação duradoura com toque confortável na pele',
    ],
    postCare: [
      'Remoção suave com água micelar ao fim do evento',
      'Hidratação facial noturna para manter o viço',
    ],
  },
];

export const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: 'case-1',
    number: '01',
    label: 'Design Masculino',
    title: 'Limpeza precisa preservando o formato natural masculino',
    protocolName: 'Design Masculino',
    duration: '30 min',
    maintenance: '05 a 10 dias',
    maintenanceNote: '*depende do tipo de pele/prazo variável',
    challenge:
      'Excesso de fios dispersos ao redor do arco e entre as sobrancelhas fechando o olhar, com receio de afinar demais.',
    approach:
      'Remoção conservadora na pinça apenas nos excessos de contorno e nivelamento sutil dos fios superiores.',
    outcome:
      'Expressão visivelmente mais limpa, definida e harmônica sem perder a estrutura masculina original.',
    clientQuote:
      'Ficou exatamente como eu queria: super natural, limpo e ninguém diz que mexi.',
    clientName: 'Rafael Mendes · Resultado real',
    beforeSrc: STUDIO_ASSETS.menBefore,
    beforeTransform: 'translate(-1.4%, -2.12%) scale(1.1025) rotate(0.7deg)',
    afterTransform: 'translate(1.04%, 2.29%) scale(1.08) rotate(-0.7deg)',
    src: STUDIO_ASSETS.menAfterFront,
    alt: 'Comparativo real antes e depois de design de sobrancelhas masculino',
    objectPosition: '50% 50%',
  },
  {
    id: 'case-2',
    number: '02',
    label: 'Design & Simetria',
    title: 'Equilíbrio do olhar respeitando a leveza dos fios',
    protocolName: 'Design Personalizado',
    duration: '40 min',
    maintenance: '05 a 10 dias',
    maintenanceNote: '*depende do tipo de pele/prazo variável',
    challenge:
      'Desnível entre os arcos e fios desalinhados que pesavam a expressão natural do rosto.',
    approach:
      'Mapeamento visagista aprovado no espelho, limpeza precisa e finalização com hidratação folicular.',
    outcome:
      'Arcos equilibrados e olhar aberto, combinando perfeitamente com o formato do rosto e volume dos cachos.',
    clientQuote:
      'Aprovamos cada detalhe no espelho antes de começar e o resultado ficou leve do jeito que amo.',
    clientName: 'Larissa Nogueira · Resultado real',
    src: STUDIO_ASSETS.clientCurlyBrows,
    alt: 'Cliente com sobrancelhas desenhadas de forma natural e expressiva',
    objectPosition: '50% 20%',
  },
  {
    id: 'case-3',
    number: '03',
    label: 'Henna & Definição',
    title: 'Sobrancelhas preenchidas com naturalidade no dia a dia',
    protocolName: 'Design com Henna',
    duration: '50 min',
    maintenance: '05 a 10 dias',
    maintenanceNote: '*depende do tipo de pele/prazo variável',
    challenge:
      'Pequenas falhas no corpo e cauda da sobrancelha que exigiam lápis e sombra toda manhã.',
    approach:
      'Colorimetria suave ajustada ao tom natural do cabelo, aplicada com início leve e degradê macio.',
    outcome:
      'Sobrancelhas definidas logo ao acordar, harmonizando com o sorriso e dispensando retoques diários.',
    clientQuote:
      'A cor ficou idêntica ao meu fio, zero artificialidade e ganhei praticidade todos os dias.',
    clientName: 'Camila Andrade · Resultado real',
    src: STUDIO_ASSETS.clientNaturalSmile,
    alt: 'Cliente sorridente com sobrancelhas naturais e definição suave',
    objectPosition: '50% 20%',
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
    duration: '20 a 50 min',
    description:
      'Execução delicada na pinça cirúrgica, henna translúcida ou Brow Lamination com ativos botânicos que respeitam sua pele.',
    detail: 'Atendimento individual com conforto e biossegurança.',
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
    'Protocolos Masculinos e Femininos de Alta Naturalidade',
  ],
  biosafety: [
    'Instrumentais em aço cirúrgico esterilizados em autoclave a cada cliente',
    'Materiais descartáveis individuais e atendimento com máscara e proteção completa',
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
    service: 'Design Personalizado',
    channel: 'WhatsApp',
    quote:
      '“Kassy acertou exatamente a leveza que eu queria. Só passo a escovinha pela manhã e já me sinto pronta.”',
    photo: STUDIO_ASSETS.clientNaturalSmile,
    photoAlt: 'Camila com sobrancelhas naturais e bem desenhadas',
    objectPosition: '50% 20%',
  },
  {
    id: 'test-2',
    name: 'Rafael Mendes',
    ageOrRole: '29 anos · Engenheiro',
    service: 'Design Masculino',
    channel: 'Instagram',
    quote:
      '“Tinha receio de ficar artificial, mas o resultado foi extremamente natural — alinhado, limpo e discreto.”',
    photo: STUDIO_ASSETS.menAfterProfile,
    photoAlt: 'Rafael após atendimento de design masculino de sobrancelhas',
    objectPosition: '50% 22%',
  },
  {
    id: 'test-3',
    name: 'Beatriz Monteiro',
    ageOrRole: '36 anos · Empresária',
    service: 'Brow Lamination',
    channel: 'WhatsApp',
    quote:
      '“Biossegurança impecável e cuidado em cada detalhe. Meus fios ficaram alinhados e macios por semanas.”',
    photo: STUDIO_ASSETS.clientDefinedBrows,
    photoAlt: 'Beatriz com sobrancelhas definidas e pele iluminada',
    objectPosition: '50% 20%',
  },
  {
    id: 'test-4',
    name: 'Larissa Nogueira',
    ageOrRole: '28 anos · Advogada',
    service: 'Design com Henna',
    channel: 'Instagram',
    quote:
      '“Mostrou todo o mapeamento no espelho antes de começar e escolheu o tom perfeito para o meu rosto.”',
    photo: STUDIO_ASSETS.clientCurlyBrows,
    photoAlt: 'Larissa com sobrancelhas simétricas e naturais',
    objectPosition: '50% 18%',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    number: '01.',
    question: 'Dói fazer o design, henna ou Brow Lamination?',
    answer:
      'Trabalhamos com pinçagem precisa, emoliência suave e compressas calmantes de camomila para tornar a sessão confortável mesmo em peles reativas. No Brow Lamination e no Spa você apenas sente o toque leve dos pincéis e escovinhas.',
  },
  {
    id: 'faq-2',
    number: '02.',
    question: 'Quanto tempo dura o atendimento e o resultado?',
    answer:
      'As sessões duram entre 30 e 60 minutos, sem pressa. O Design Personalizado (feminino ou masculino) mantém o formato limpo por 05 a 10 dias (depende do tipo da pele/prazo variável); a Henna suave dura de 05 a 10 dias na pele; e o Brow Lamination permanece alinhado por 45 a 60 dias.',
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
