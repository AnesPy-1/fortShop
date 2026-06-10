export interface Account {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  basePrice?: number;
  status: 'available' | 'reserved' | 'sold';
  mainImage: string;
  gallery: string[];
  vbucks: number;
  skinsCount: number;
  saveTheWorld: boolean;
  saveTheWorldType?: string;
  emailChange: boolean;
  guarantee: boolean;
  guaranteeType?: string;
  telegramPostUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Testimonial {
  id: string;
  customerName: string;
  text: string;
  screenshot: string | null;
  date: string | null;
  telegramLink?: string;
}

export interface Statistic {
  id: string;
  title: string;
  value: string;
  suffix?: string;
  icon: string;
}

export interface ProductVariantPrice {
  id: string;
  price: number | null;
  discountPrice: number | null;
  finalPrice: number;
  hasDiscount: boolean;
  discountPercentage: number | null;
  isActive: boolean;
}

export interface ProductVariant {
  id: string;
  title: string;
  basePrice: number | null;
  discountPrice: number | null;
  finalPrice: number | null;
  hasDiscount: boolean;
  discountPercentage: number | null;
  prices: ProductVariantPrice[];
  price: ProductVariantPrice | null;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  image: string | null;
  description: string;
  basePrice: number | null;
  discountPrice: number | null;
  finalPrice: number | null;
  lowestPrice: number | null;
  displayPrice: number | null;
  pricePrefix: string | null;
  hasDiscount: boolean;
  discountPercentage: number | null;
  telegramPostUrl: string;
  isActive: boolean;
  variants: ProductVariant[];
  createdAt: string;
  updatedAt: string;
}

export interface SiteSettings {
  siteName: string;
  siteDescription: string;
  favicon?: string | null;
  logo?: string | null;
  supportTelegramUsername: string;
  supportTelegramLink: string;
  footerTelegramChannelUrl?: string | null;
  testimonialsChannelUrl?: string | null;
  footerCreditText: string;
  footerCreditTelegramUsername: string;
  footerCreditTelegramLink: string;
}

export interface HomeData {
  settings: SiteSettings;
  statistics: Statistic[];
  accounts: Account[];
  products: Product[];
}

export interface AccountPageData {
  account: Account;
  relatedAccounts: Account[];
}

export interface TestimonialsPageData {
  testimonials: Testimonial[];
}

export interface ProductsPageData {
  products: Product[];
}

export interface ProductPageData {
  product: Product;
}
