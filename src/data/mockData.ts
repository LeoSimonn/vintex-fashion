import type { Product, Brecho, OrderItem, SellerNotification } from '../types';

export const INITIAL_BRECHOS: Brecho[] = [
  {
    id: 'b1',
    name: 'Brechó Aurora',
    isVerified: true,
    rating: 4.8,
    reviewCount: 124,
    salesCount: 152,
    followersCount: 1240,
    location: 'Porto Alegre, RS',
    bio: 'Moda vintage selecionada a dedo em Porto Alegre. Peças dos anos 80, 90 e 2000 em excelente estado.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    banner: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200',
    isFollowing: true,
  },
  {
    id: 'b2',
    name: 'Garimpo Urbano',
    isVerified: true,
    rating: 4.9,
    reviewCount: 89,
    salesCount: 210,
    followersCount: 2150,
    location: 'São Paulo, SP',
    bio: 'Streetwear raro, jaquetas oversized e achados Y2K no coração de SP. Entregamos para todo o Brasil.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    banner: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=1200',
    isFollowing: false,
  },
  {
    id: 'b3',
    name: 'Vintage Vault',
    isVerified: false,
    rating: 4.7,
    reviewCount: 56,
    salesCount: 94,
    followersCount: 830,
    location: 'Curitiba, PR',
    bio: 'Especializados em alfaiataria retrô, jaquetas de couro e vestidos atemporais.',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=300',
    banner: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&q=80&w=1200',
    isFollowing: false,
  },
  {
    id: 'b4',
    name: 'Retro Chic',
    isVerified: true,
    rating: 4.9,
    reviewCount: 142,
    salesCount: 340,
    followersCount: 3100,
    location: 'Rio de Janeiro, RJ',
    bio: 'Estilo carioca despojado e peças vintage selecionadas com amor.',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=300',
    banner: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1200',
    isFollowing: true,
  },
  {
    id: 'b5',
    name: 'Achadinhos da Isa',
    isVerified: false,
    rating: 4.6,
    reviewCount: 32,
    salesCount: 48,
    followersCount: 520,
    location: 'Florianópolis, SC',
    bio: 'Peças praianas, tricots artesanais e acessórios únicos até R$ 80.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300',
    banner: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200',
    isFollowing: false,
  },
  {
    id: 'b6',
    name: 'Brechó Porto Bellus',
    isVerified: true,
    rating: 4.8,
    reviewCount: 95,
    salesCount: 180,
    followersCount: 1650,
    location: 'Belo Horizonte, MG',
    bio: 'Moda autoral seminova e grifes internacionais sustentáveis.',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=300',
    banner: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1200',
    isFollowing: false,
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Jaqueta Jeans Oversized Vintage',
    price: 89.90,
    originalPrice: 220.00,
    size: 'M',
    condition: 'Excelente',
    category: 'Jaquetas',
    color: 'Azul',
    brand: 'Levi\'s',
    location: 'Porto Alegre, RS',
    brechoId: 'b1',
    brechoName: 'Brechó Aurora',
    isVerifiedBrecho: true,
    images: [
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Jaqueta jeans vintage em excelente estado, lavagem clara, botões originais e caimento oversized noventista perfeito.',
    views: 482,
    likes: 64,
    status: 'active',
    createdAt: '2026-08-01',
    styleTags: ['Vintage', 'Streetwear', 'Casual']
  },
  {
    id: 'p2',
    name: 'Vestido Floral Y2K com Renda',
    price: 49.90,
    originalPrice: 130.00,
    size: 'P',
    condition: 'Excelente',
    category: 'Vestidos',
    color: 'Preto',
    brand: 'Zara',
    location: 'Porto Alegre, RS',
    brechoId: 'b1',
    brechoName: 'Brechó Aurora',
    isVerifiedBrecho: true,
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Vestido leve estilo slip dress dos anos 2000, detalhe em renda no decote e caimento fluído superfofo.',
    views: 321,
    likes: 45,
    status: 'active',
    createdAt: '2026-08-04',
    styleTags: ['Y2K', 'Feminino', 'Casual']
  },
  {
    id: 'p3',
    name: 'Tênis Converse All Star Vintage 90s',
    price: 110.00,
    originalPrice: 299.00,
    size: '38',
    condition: 'Bom',
    category: 'Calçados',
    color: 'Vermelho',
    brand: 'Converse',
    location: 'Porto Alegre, RS',
    brechoId: 'b1',
    brechoName: 'Brechó Aurora',
    isVerifiedBrecho: true,
    images: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'All star vermelho clássico cano alto com pátina de uso autêntica e solado firme.',
    views: 298,
    likes: 51,
    status: 'active',
    createdAt: '2026-08-05',
    styleTags: ['Streetwear', 'Vintage']
  },
  {
    id: 'p4',
    name: 'Calça Cargo Utilitária Verde Militar',
    price: 75.00,
    originalPrice: 190.00,
    size: 'G',
    condition: 'Excelente',
    category: 'Calças',
    color: 'Verde',
    brand: 'Dickies',
    location: 'São Paulo, SP',
    brechoId: 'b2',
    brechoName: 'Garimpo Urbano',
    isVerifiedBrecho: true,
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Calça cargo resistente com 6 bolsos funcionais, ajuste na cintura e barra ajustável.',
    views: 512,
    likes: 88,
    status: 'active',
    createdAt: '2026-08-02',
    styleTags: ['Streetwear', 'Masculino', 'Casual']
  },
  {
    id: 'p5',
    name: 'Blazer de Alfaiataria Xadrez Retro',
    price: 125.00,
    originalPrice: 380.00,
    size: 'M',
    condition: 'Excelente',
    category: 'Jaquetas',
    color: 'Marrom',
    brand: 'Vintage Autêntico',
    location: 'Curitiba, PR',
    brechoId: 'b3',
    brechoName: 'Vintage Vault',
    isVerifiedBrecho: false,
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Blazer estruturado com ombro marcado, estampa xadrez príncipe de gales vintage anos 80.',
    views: 189,
    likes: 34,
    status: 'active',
    createdAt: '2026-08-06',
    styleTags: ['Vintage', 'Social']
  },
  {
    id: 'p6',
    name: 'Camiseta de Banda Rock Graphic Tee',
    price: 45.00,
    originalPrice: 110.00,
    size: 'GG',
    condition: 'Bom',
    category: 'Camisetas',
    color: 'Cinza',
    brand: 'Nirvana Tour',
    location: 'São Paulo, SP',
    brechoId: 'b2',
    brechoName: 'Garimpo Urbano',
    isVerifiedBrecho: true,
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Camiseta estonada 100% algodão com gola levemente desgastada e caimento bem relaxado.',
    views: 410,
    likes: 72,
    status: 'active',
    createdAt: '2026-08-07',
    styleTags: ['Streetwear', 'Vintage', 'Casual']
  },
  {
    id: 'p7',
    name: 'Saia Plissada Midi de Couro Sintético',
    price: 68.00,
    originalPrice: 179.00,
    size: 'P',
    condition: 'Novo',
    category: 'Saias',
    color: 'Preto',
    brand: 'Mango',
    location: 'Rio de Janeiro, RJ',
    brechoId: 'b4',
    brechoName: 'Retro Chic',
    isVerifiedBrecho: true,
    images: [
      'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Saia midi plissada de brilho sutil com etiqueta de brechó desapego novo.',
    views: 240,
    likes: 39,
    status: 'active',
    createdAt: '2026-08-03',
    styleTags: ['Feminino', 'Social', 'Casual']
  },
  {
    id: 'p8',
    name: 'Óculos de Sol Cat-Eye 90s Vintage',
    price: 35.00,
    originalPrice: 90.00,
    size: 'Único',
    condition: 'Excelente',
    category: 'Acessórios',
    color: 'Tartaruga',
    brand: 'Sem Marca',
    location: 'Florianópolis, SC',
    brechoId: 'b5',
    brechoName: 'Achadinhos da Isa',
    isVerifiedBrecho: false,
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Óculos com armação de acrílico tartaruga e proteção UV400 em perfeito estado.',
    views: 310,
    likes: 58,
    status: 'active',
    createdAt: '2026-08-08',
    styleTags: ['Y2K', 'Acessórios', 'Vintage']
  },
  {
    id: 'p9',
    name: 'Bolsa Baguette de Ombro Couro Vinho',
    price: 85.00,
    originalPrice: 240.00,
    size: 'Único',
    condition: 'Excelente',
    category: 'Acessórios',
    color: 'Vinho',
    brand: 'Fendi Vibe',
    location: 'Belo Horizonte, MG',
    brechoId: 'b6',
    brechoName: 'Brechó Porto Bellus',
    isVerifiedBrecho: true,
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Bolsa baguette clássica noventista com ferragens douradas preserved.',
    views: 450,
    likes: 92,
    status: 'active',
    createdAt: '2026-08-09',
    styleTags: ['Y2K', 'Vintage', 'Feminino']
  },
  {
    id: 'p10',
    name: 'Suéter Tricot Oversized Gola Alta',
    price: 59.90,
    originalPrice: 160.00,
    size: 'G',
    condition: 'Excelente',
    category: 'Jaquetas',
    color: 'Off-White',
    brand: 'Gap Vintage',
    location: 'Florianópolis, SC',
    brechoId: 'b5',
    brechoName: 'Achadinhos da Isa',
    isVerifiedBrecho: false,
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Tricot quentinho textura em trança, macio e extremamente confortável.',
    views: 275,
    likes: 42,
    status: 'active',
    createdAt: '2026-08-02',
    styleTags: ['Casual', 'Vintage']
  },
  {
    id: 'p11',
    name: 'Calça Jeans Mom High Waist 90s',
    price: 79.90,
    originalPrice: 199.00,
    size: '38',
    condition: 'Excelente',
    category: 'Calças',
    color: 'Azul',
    brand: 'Wrangler',
    location: 'Porto Alegre, RS',
    brechoId: 'b1',
    brechoName: 'Brechó Aurora',
    isVerifiedBrecho: true,
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Jeans rígido 100% algodão vintage de cintura super alta e caimento afunilado impecável.',
    views: 390,
    likes: 67,
    status: 'active',
    createdAt: '2026-08-10',
    styleTags: ['Vintage', 'Casual']
  },
  {
    id: 'p12',
    name: 'Bota Coturno de Couro Preto Tratorado',
    price: 139.90,
    originalPrice: 340.00,
    size: '37',
    condition: 'Excelente',
    category: 'Calçados',
    color: 'Preto',
    brand: 'Dr. Martens',
    location: 'Curitiba, PR',
    brechoId: 'b3',
    brechoName: 'Vintage Vault',
    isVerifiedBrecho: false,
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Coturno em couro legítimo robusto com cadarço amarelo customizado.',
    views: 620,
    likes: 110,
    status: 'active',
    createdAt: '2026-08-01',
    styleTags: ['Streetwear', 'Vintage']
  }
];

export const INITIAL_ORDERS: OrderItem[] = [
  {
    id: 'o1',
    code: 'VTX-20384',
    date: '2026-08-11',
    items: [
      {
        product: INITIAL_PRODUCTS[0],
        quantity: 1
      }
    ],
    subtotal: 89.90,
    shipping: 12.90,
    total: 102.80,
    status: 'Enviado',
    shippingMethod: 'standard',
    address: {
      name: 'Isadora Eggers',
      street: 'Rua dos Andradas, 450 - Ap 302',
      city: 'Porto Alegre, RS',
      zip: '90010-001'
    },
    buyerName: 'Lucas Mendes'
  },
  {
    id: 'o2',
    code: 'VTX-19402',
    date: '2026-08-09',
    items: [
      {
        product: INITIAL_PRODUCTS[3],
        quantity: 1
      }
    ],
    subtotal: 75.00,
    shipping: 0.00,
    total: 75.00,
    status: 'Finalizado',
    shippingMethod: 'pickup',
    address: {
      name: 'Camila Silva',
      street: 'Av. Paulista, 1000',
      city: 'São Paulo, SP',
      zip: '01310-100'
    },
    buyerName: 'Camila Silva'
  }
];

export const INITIAL_NOTIFICATIONS: SellerNotification[] = [
  {
    id: 'n1',
    type: 'like',
    message: 'Maria curtiu a sua Jaqueta Jeans Oversized Vintage.',
    time: 'Há 15 minutos',
    read: false
  },
  {
    id: 'n2',
    type: 'sale',
    message: 'Você realizou uma nova venda! Pedido #VTX-20384.',
    time: 'Há 2 horas',
    read: false
  },
  {
    id: 'n3',
    type: 'follow',
    message: 'Lucas começou a seguir o Brechó Aurora.',
    time: 'Há 5 horas',
    read: true
  },
  {
    id: 'n4',
    type: 'views',
    message: 'Seu produto Vestido Floral Y2K alcançou 300 visualizações!',
    time: 'Ontem',
    read: true
  }
];
