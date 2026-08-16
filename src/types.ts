export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  promoPrice?: number;
  category: string;
  stock: number;
  images: string[];
  featured: boolean;
  active: boolean;
  materials?: string;
  dimensions?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText?: string;
  ctaLink?: string;
  order: number;
  active: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  minOrderValue?: number;
  maxUses?: number;
  usedCount: number;
  expiresAt?: string;
  active: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CategoryItem {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  icon?: string;
  order?: number;
  active?: boolean;
}

export interface ShippingOption {
  id: 'pac' | 'sedex' | 'retirada';
  name: string;
  serviceName: string;
  price: number;
  days: string;
  isFree?: boolean;
}

export interface ShippingAddress {
  cep: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  address?: ShippingAddress;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  shippingMethod?: string;
  shippingDays?: string;
  discount: number;
  couponCode?: string;
  total: number;
  paymentMethod: 'pix' | 'credit_card' | 'cash' | 'boleto';
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  source: 'website' | 'pdv';
  notes?: string;
  createdAt: string;
}

export interface StoreSettings {
  storeName: string;
  tagline?: string;
  email?: string;
  phone?: string;
  whatsappNumber: string;
  instagram: string;
  address: string;
  workingHours: string;
  originCep?: string;
  freeShippingThreshold: number;
  orderMessageTemplate?: string;
}

export interface ViaCepResponse {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  ibge: string;
  gia: string;
  ddd: string;
  siafi: string;
  erro?: boolean;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location?: string;
  role?: string;
  avatar?: string;
  avatarUrl?: string;
  rating: number;
  productPurchased?: string;
  comment: string;
  date?: string;
}

export interface HomePageContent {
  // Top Announcement Bar
  announcementActive?: boolean;
  announcementText?: string;
  announcementTag?: string;

  // Hero Tag
  heroTag?: string;

  // Benefits / Trust Signals Section
  benefitsActive?: boolean;
  benefits?: BenefitItem[];
  benefitsList?: BenefitItem[];

  // Categories Section
  categoriesActive?: boolean;
  categoriesBadge?: string;
  categoriesTitle?: string;
  categoriesSubtitle?: string;

  // Catalog / Products Showcase Section
  catalogActive?: boolean;
  catalogBadge?: string;
  catalogTitle?: string;
  catalogSubtitle?: string;
  productsBadge?: string;
  productsTitle?: string;
  productsSubtitle?: string;

  // Testimonials Section
  testimonialsActive?: boolean;
  testimonialsBadge?: string;
  testimonialsTitle?: string;
  testimonialsSubtitle?: string;
  testimonialsScore?: string;
  testimonialsCountText?: string;
  testimonials?: TestimonialItem[];
  testimonialsList?: TestimonialItem[];
  trustBadgesActive?: boolean;

  // About Section
  aboutActive?: boolean;
  aboutBadge?: string;
  aboutTitle?: string;
  aboutParagraph1?: string;
  aboutParagraph2?: string;
  aboutExperienceYears?: string;
  aboutExperienceSubtitle?: string;
  aboutImageUrl1?: string;
  aboutImageUrl2?: string;
  aboutPillar1Title?: string;
  aboutPillar1Desc?: string;
  aboutPillar2Title?: string;
  aboutPillar2Desc?: string;

  // Contact Section
  contactActive?: boolean;
  contactBadge?: string;
  contactTitle?: string;
  contactSubtitle?: string;
  contactBoxTitle?: string;
  contactBoxText?: string;

  // Footer customization
  footerDescription?: string;
  footerCopyright?: string;
}
