import { Product, Banner, Coupon, StoreSettings, CategoryItem, HomePageContent } from '../types';

export const INITIAL_SETTINGS: StoreSettings = {
  storeName: "Arte e Torno Artesanatos",
  tagline: "Peças exclusivas de artesanato, torneadas e feitas à mão com amor e afeto",
  email: "arteetornoartesanatos@gmail.com",
  phone: "+55 66 98410-3362",
  whatsappNumber: "5566984103362",
  instagram: "https://www.instagram.com/arte_e_torno?igsh=Nzk3c3lzeGlucXh4",
  address: "Mato Grosso - Atendimento e Envio para Todo o Brasil",
  workingHours: "Segunda a Sexta: 08h às 18h | Sábado: 08h às 13h",
  originCep: "78890-000",
  freeShippingThreshold: 199.00,
  orderMessageTemplate: `Olá, Arte e Torno Artesanatos! ✨ Gostaria de confirmar o meu pedido realizado pelo site:`
};

export const INITIAL_BANNERS: Banner[] = [
  {
    id: "banner-1",
    title: "Artesanato & Madeira Torneada com Amor",
    subtitle: "Peças nobres esculpidas no torno com madeiras selecionadas, acabamento acetinado com óleos naturais e design afetivo exclusivo.",
    imageUrl: "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1600&q=80",
    ctaText: "Ver Peças Torneadas",
    ctaLink: "#vitrine",
    order: 1,
    active: true
  },
  {
    id: "banner-2",
    title: "Gamelas, Centros de Mesa & Bowls Nobres",
    subtitle: "Curvas perfeitas torneadas à mão para decorar sua mesa, servir com sofisticação e encantar seu lar.",
    imageUrl: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1600&q=80",
    ctaText: "Explorar Coleção",
    ctaLink: "#vitrine",
    order: 2,
    active: true
  },
  {
    id: "banner-3",
    title: "Pilões, Tábuas & Utensílios Artesanais",
    subtitle: "A durabilidade e a beleza das madeiras nobres brasileiras esculpidas pelo artesão Marcos Jesus.",
    imageUrl: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=1600&q=80",
    ctaText: "Encomendar Peça",
    ctaLink: "#contato",
    order: 3,
    active: true
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Fruteira Orgânica Torneada em Madeira Nobre",
    description: "Fruteira esculpida artesanalmente no torno em bloco maciço de madeira nobre brasileira. Possui desenho orgânico fluido, bordas finas com acabamento sedoso e tratamento com óleo mineral atóxico e cera de abelha natural. Peça única de colecionador.",
    price: 249.90,
    promoPrice: 219.90,
    category: "Peças Torneadas no Torno",
    stock: 6,
    featured: true,
    active: true,
    materials: "Madeira maciça nobre selecionada, Óleo mineral grau alimentício, Cera de abelha pura",
    dimensions: "32cm diâmetro x 12cm altura",
    images: [
      "https://images.unsplash.com/photo-1615865417491-9941019fbc00?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584727638096-042c45049ebe?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: "prod-2",
    name: "Pilão Rústico Torneado com Socador em Jatobá",
    description: "Pilão tradicional esculpido no torno mecânico a partir de tronco selecionado de jatobá maciço. Alta densidade, peso ideal para moer temperos com facilidade e estética clássica para cozinhas sofisticadas e áreas gourmet.",
    price: 139.00,
    promoPrice: 119.00,
    category: "Pilões & Utensílios de Madeira",
    stock: 10,
    featured: true,
    active: true,
    materials: "Jatobá maciço de reflorestamento, Acabamento selado com óleo vegetal natural",
    dimensions: "Pilão 18cm altura x 14cm diâmetro | Socador 22cm comprimento",
    images: [
      "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: "prod-3",
    name: "Gamela Oval Rústica para Churrasco & Servir",
    description: "Gamela esculpida e lixada manualmente com pegadores ergonômicos esculpidos na própria madeira. Não absorve umidade nem odores, sendo perfeita para servir carnes, pães rústicos, queijos e petiscos.",
    price: 185.00,
    category: "Gamelas & Centros de Mesa",
    stock: 8,
    featured: true,
    active: true,
    materials: "Madeira nobre tratada termicamente, Cera de carnaúba e óleo atóxico",
    dimensions: "45cm comprimento x 26cm largura x 6cm profundidade",
    images: [
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: "prod-4",
    name: "Vaso Decorativo Torneado com Gargalo Esculpido",
    description: "Vaso ornamental produzido no torno de madeira com linhas contemporâneas e curvas clássicas. Destaca os veios naturais e as nuances douradas da madeira. Ideal para compor arranjos desidratados ou como objeto escultórico.",
    price: 175.00,
    category: "Peças Torneadas no Torno",
    stock: 5,
    featured: true,
    active: true,
    materials: "Cerne de madeira nobre, Verniz fosco acetinado ecológico",
    dimensions: "28cm altura x 16cm diâmetro",
    images: [
      "https://images.unsplash.com/photo-1584727638096-042c45049ebe?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1615865417491-9941019fbc00?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: "prod-5",
    name: "Tábua Gourmet com Marchetaria Geométrica",
    description: "Tábua de corte e servir produzida com encaixes precisos de madeiras nobres de diferentes tonalidades naturais (sem tingimento artificial). Espessura robusta com canaleta coletora e canal para retenção de líquidos.",
    price: 210.00,
    promoPrice: 189.00,
    category: "Tábuas Nobres & Petisqueiras",
    stock: 7,
    featured: false,
    active: true,
    materials: "Composição marchetada de Cumaru, Roxinho e Tauari, Selante impermeabilizante mineral",
    dimensions: "40cm x 28cm x 3.5cm espessura",
    images: [
      "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: "prod-6",
    name: "Bowl Torneado Multiuso com Tampa de Encaixe",
    description: "Recipiente torneado com tampa ajustada com precisão milimétrica. Pode ser utilizado como açucareiro, porta-temperos finos, porta-joias de cabeceira ou elemento decorativo de alto padrão.",
    price: 125.00,
    category: "Porta-Joias & Baús Maciços",
    stock: 9,
    featured: false,
    active: true,
    materials: "Madeira maciça nobre, Puxador torneado integrado",
    dimensions: "14cm diâmetro x 11cm altura",
    images: [
      "https://images.unsplash.com/photo-1615865417491-9941019fbc00?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584727638096-042c45049ebe?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: "prod-7",
    name: "Par de Castiçais Torneados Barroco Contemporâneo",
    description: "Dupla de castiçais com curvas clássicas esculpidas no torno artesanal, com suporte metálico em latão embutido para velas cônicas ou aromáticas. Traz requinte acolhedor para jantares e mesas postas.",
    price: 155.00,
    category: "Decoração & Luminárias em Madeira",
    stock: 6,
    featured: false,
    active: true,
    materials: "Madeira nobre tratada, Encaixe em latão dourado",
    dimensions: "Peça 1: 24cm altura | Peça 2: 19cm altura",
    images: [
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584727638096-042c45049ebe?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: "prod-8",
    name: "Petisqueira Giratória Torneada com 4 Divisórias",
    description: "Petisqueira circular esculpida no torno com cavidades arredondadas para castanhas, azeitonas, queijos e molhos. Base com rotação suave de 360 graus para servir os convidados com praticidade e elegância.",
    price: 195.00,
    category: "Tábuas Nobres & Petisqueiras",
    stock: 5,
    featured: true,
    active: true,
    materials: "Madeira maciça nobre, Sistema de rolamento blindado giratório",
    dimensions: "35cm diâmetro x 4cm altura",
    images: [
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1615865417491-9941019fbc00?auto=format&fit=crop&w=800&q=80"
    ]
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    id: "coupon-1",
    code: "ARTE10",
    type: "percent",
    value: 10,
    minOrderValue: 50,
    maxUses: 100,
    usedCount: 14,
    active: true
  },
  {
    id: "coupon-2",
    code: "TORNO15",
    type: "percent",
    value: 15,
    minOrderValue: 100,
    maxUses: 50,
    usedCount: 8,
    active: true
  },
  {
    id: "coupon-3",
    code: "MADEIRA20",
    type: "fixed",
    value: 20,
    minOrderValue: 150,
    maxUses: 30,
    usedCount: 3,
    active: true
  }
];

export const INITIAL_CATEGORIES: CategoryItem[] = [
  {
    id: "cat-1",
    name: "Peças Torneadas no Torno",
    description: "Fruteiras, bowls, pratos e vasos esculturais torneados em madeira maciça.",
    imageUrl: "https://images.unsplash.com/photo-1615865417491-9941019fbc00?auto=format&fit=crop&w=500&q=80",
    icon: "Trees",
    order: 1,
    active: true
  },
  {
    id: "cat-2",
    name: "Gamelas & Centros de Mesa",
    description: "Gamelas rústicas, travessas e centros de mesa com curvas naturais.",
    imageUrl: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=500&q=80",
    icon: "Gift",
    order: 2,
    active: true
  },
  {
    id: "cat-3",
    name: "Tábuas Nobres & Petisqueiras",
    description: "Tábuas de corte com marchetaria e petisqueiras esculpidas para áreas gourmet.",
    imageUrl: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=500&q=80",
    icon: "PackageOpen",
    order: 3,
    active: true
  },
  {
    id: "cat-4",
    name: "Pilões & Utensílios de Madeira",
    description: "Pilões artesanais, socadores, moedores e utensílios em jatobá e cumaru.",
    imageUrl: "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=500&q=80",
    icon: "Flame",
    order: 4,
    active: true
  },
  {
    id: "cat-5",
    name: "Decoração & Luminárias em Madeira",
    description: "Castiçais, luminárias torneadas e esculturas que acolhem os ambientes.",
    imageUrl: "https://images.unsplash.com/photo-1584727638096-042c45049ebe?auto=format&fit=crop&w=500&q=80",
    icon: "Feather",
    order: 5,
    active: true
  },
  {
    id: "cat-6",
    name: "Porta-Joias & Baús Maciços",
    description: "Caixas, baús torneados e porta-joias com acabamento acetinado fino.",
    imageUrl: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=500&q=80",
    icon: "Lock",
    order: 6,
    active: true
  }
];

export const CATEGORIES = INITIAL_CATEGORIES.map((c) => c.name);

export const INITIAL_HOME_PAGE_CONTENT: HomePageContent = {
  // Top Announcement Bar
  announcementActive: true,
  announcementText: "✨ Frete Grátis para todo o Brasil em compras acima de R$ 199 | Peças 100% Artesanais no Torno",
  announcementTag: "Destaque Oficial",

  // Benefits / Trust Signals Section
  benefitsActive: true,
  benefitsList: [
    {
      id: "ben-1",
      iconName: "Heart",
      title: "100% Feito à Mão no Torno",
      description: "Cada detalhe esculpido e lixado à mão com carinho e matérias-primas nobres selecionadas."
    },
    {
      id: "ben-2",
      iconName: "Package",
      title: "Embalagem Nobre e Segura",
      description: "Todas as peças são enviadas com proteção reforçada, aroma suave e prontas para presentear."
    },
    {
      id: "ben-3",
      iconName: "ShieldCheck",
      title: "Envio para Todo o Brasil",
      description: "Rastreamento ponta a ponta pelos Correios com garantia total de integridade até a sua porta."
    },
    {
      id: "ben-4",
      iconName: "MessageCircle",
      title: "Atendimento Direto no WhatsApp",
      description: "Tire dúvidas, personalize gravações e converse direto com o ateliê do Marcos Jesus."
    }
  ],

  // Categories Section
  categoriesActive: true,
  categoriesBadge: "Coleções em Madeira",
  categoriesTitle: "Categorias da Vitrine",
  categoriesSubtitle: "Navegue pelas principais criações do torno, marcenaria artística e decoração nobre",

  // Catalog Section
  catalogActive: true,
  catalogBadge: "Catálogo Oficial",
  catalogTitle: "Nossas Peças Artesanais",
  catalogSubtitle: "Peças exclusivas torneadas em madeiras nobres brasileiras com acabamento acetinado à base de óleos vegetais e ceras naturais.",

  // Testimonials Section
  testimonialsActive: true,
  testimonialsBadge: "Satisfação Comprovada",
  testimonialsTitle: "O Que Nossos Clientes Dizem",
  testimonialsSubtitle: "A paixão pela arte no torno e o carinho em cada acabamento refletidos na experiência de quem já recebeu nossas peças em casa.",
  testimonialsScore: "4.9 de 5.0",
  testimonialsCountText: "+380 clientes satisfeitos",
  testimonialsList: [
    {
      id: '1',
      name: 'Helena Vasconcelos',
      location: 'Cuiabá, MT',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      productPurchased: 'Fruteira Torneada em Madeira Nobre',
      comment: 'Recebi a fruteira e fiquei simplesmente encantada! O acabamento da madeira no torno é de uma perfeição surreal, sedoso ao toque e com o aroma natural da madeira. Chegou super bem embalada e com um recadinho carinhoso. Recomendo de olhos fechados!',
      date: 'Há 3 dias'
    },
    {
      id: '2',
      name: 'Carlos Eduardo Ramos',
      location: 'São Paulo, SP',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      productPurchased: 'Vaso Orgânico Torneado em Jatobá',
      comment: 'Comprei para decorar a mesa de centro da minha sala de estar e virou o destaque absoluto da casa. Dá para notar o amor e a técnica empregados em cada curva da peça. O atendimento pelo WhatsApp foi impecável e tiraram todas as minhas dúvidas.',
      date: 'Há 1 semana'
    },
    {
      id: '3',
      name: 'Mariana Silveira',
      location: 'Curitiba, PR',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      productPurchased: 'Conjunto de Pratos Rústicos Artesanais',
      comment: 'Peças maravilhosas, muito mais bonitas pessoalmente do que nas fotos! O envio foi rápido, com rastreamento certinho pelos Correios e tudo chegou 100% protegido e seguro. O Marcos Jesus é um verdadeiro mestre artesão.',
      date: 'Há 2 semanas'
    },
    {
      id: '4',
      name: 'Rodrigo Mendonça',
      location: 'Belo Horizonte, MG',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      productPurchased: 'Gamela e Pilão Artesanal em Madeira Maciça',
      comment: 'Qualidade excepcional. É difícil encontrar hoje em dia um trabalho em torno de madeira tão nobre e autêntico. A peça é pesada, robusta e muito elegante. Com certeza voltarei a comprar para presentear a família no fim do ano.',
      date: 'Há 3 semanas'
    },
    {
      id: '5',
      name: 'Patrícia Alencar',
      location: 'Brasília, DF',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      productPurchased: 'Centro de Mesa Marchetado Exclusivo',
      comment: 'Experiência de compra maravilhosa do início ao fim! Paguei via Pix com desconto, a confirmação foi instantânea e a entrega chegou antes do prazo previsto. O cuidado na embalagem mostra o respeito da Arte e Torno pelo cliente.',
      date: 'Há 1 mês'
    }
  ],
  trustBadgesActive: true,

  // About Section
  aboutActive: true,
  aboutBadge: "Nossa História & Mestria em Madeira",
  aboutTitle: "Onde o torno, as madeiras nobres e as mãos dão vida a peças eternas",
  aboutParagraph1: "O Arte e Torno Artesanatos (Artesanatos Marcos Jesus) nasceu da paixão profunda pela marcenaria artística, pelo ofício clássico do torno de madeira e pela nobreza das árvores brasileiras.",
  aboutParagraph2: "Acreditamos que o verdadeiro luxo reside na autenticidade da madeira maciça torneada à mão. De fruteiras e gamelas esculturais a pilões robustos, tábuas com marchetaria e peças decorativas, cada item é esculpido com precisão milimétrica, revelando veios e nuances únicos de cada tora.",
  aboutExperienceYears: "100% Autoral",
  aboutExperienceSubtitle: "Feito com dedicação",
  aboutImageUrl1: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=800&q=80",
  aboutImageUrl2: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=400&q=80",
  aboutPillar1Title: "Madeiras Nobres",
  aboutPillar1Desc: "Matéria-prima nobre, densa e com tratamento 100% natural atóxico.",
  aboutPillar2Title: "Torno de Precisão",
  aboutPillar2Desc: "Curvas suaves, acabamento sedoso ao toque e durabilidade por gerações.",

  // Contact Section
  contactActive: true,
  contactBadge: "Atendimento Personalizado",
  contactTitle: "Fale com o Ateliê",
  contactSubtitle: "Tem alguma ideia especial ou deseja encomendar um produto personalizado? Entre em contato diretamente conosco!",
  contactBoxTitle: "Arte e Torno Artesanatos",
  contactBoxText: "Estamos prontos para atender você com toda a atenção e carinho que o artesanato merece.",

  // Footer
  footerDescription: "Peças artesanais exclusivas esculpidas no torno com madeiras nobres brasileiras. Design afetivo, sofisticação e qualidade para transformar seu ambiente.",
  footerCopyright: "Arte e Torno Artesanatos Marcos Jesus. Todos os direitos reservados."
};

// Aliases for clean camelCase imports
export const initialProducts = INITIAL_PRODUCTS;
export const initialBanners = INITIAL_BANNERS;
export const initialCoupons = INITIAL_COUPONS;
export const initialCategories = INITIAL_CATEGORIES;
export const initialStoreSettings = INITIAL_SETTINGS;
export const initialHomePageContent = INITIAL_HOME_PAGE_CONTENT;
export const craftCategories = CATEGORIES;

