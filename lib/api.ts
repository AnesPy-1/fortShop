import {
  accounts as fallbackAccounts,
  products as fallbackProducts,
  statistics as fallbackStatistics,
  testimonials as fallbackTestimonials,
} from './data';
import type {
  Account,
  AccountPageData,
  HomeData,
  Product,
  ProductPageData,
  ProductsPageData,
  SiteSettings,
  Testimonial,
  TestimonialsPageData,
} from './types';

const DEFAULT_API_BASE =
  process.env.NODE_ENV === 'production' ? 'https://api.axix.ir/api' : 'http://127.0.0.1:8000/api';

const API_BASE = process.env.BACKEND_API_URL ?? DEFAULT_API_BASE;

type ApiSettingsResponse = {
  settings: SiteSettings;
};

type ApiHomeResponse = {
  settings: SiteSettings;
  statistics: HomeData['statistics'];
  accounts: Account[];
  products?: Product[];
};

type ApiAccountResponse = {
  account: Account;
  relatedAccounts: Account[];
};

type ApiTestimonialsResponse = {
  testimonials: Testimonial[];
};

type ApiProductsResponse = {
  products: Product[];
};

type ApiProductResponse = {
  product: Product;
};

async function fetchJson<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

const fallbackSettings: SiteSettings = {
  siteName: 'Axi Store',
  siteDescription: 'فروشگاه اکانت Fortnite',
  favicon: null,
  logo: null,
  supportTelegramUsername: 'axistore',
  supportTelegramLink: 'https://t.me/axistore',
  footerTelegramChannelUrl: 'https://t.me/axistore',
  testimonialsChannelUrl: 'https://t.me/axistore',
  footerCreditText: 'made with ❤️ by',
  footerCreditTelegramUsername: 'AnesPy',
  footerCreditTelegramLink: 'https://t.me/AnesPy',
};

export async function getHomeData(): Promise<HomeData> {
  const data = await fetchJson<ApiHomeResponse>('/home/');

  if (data) {
    return {
      ...data,
      products: data.products ?? fallbackProducts,
    };
  }

  return {
    settings: fallbackSettings,
    statistics: fallbackStatistics,
    accounts: fallbackAccounts,
    products: fallbackProducts,
  };
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const data = await fetchJson<ApiSettingsResponse>('/settings/');

  if (data) {
    return data.settings;
  }

  return fallbackSettings;
}

export async function getTestimonialsPageData(): Promise<TestimonialsPageData> {
  const data = await fetchJson<ApiTestimonialsResponse>('/testimonials/');

  if (data) {
    return data;
  }

  return {
    testimonials: fallbackTestimonials,
  };
}

export async function getProductsPageData(): Promise<ProductsPageData> {
  const data = await fetchJson<ApiProductsResponse>('/products/');

  if (data) {
    return data;
  }

  return {
    products: fallbackProducts,
  };
}

export async function getFeaturedProducts(): Promise<ProductsPageData> {
  const data = await fetchJson<ApiProductsResponse>('/products/featured/');

  if (data) {
    return data;
  }

  return {
    products: fallbackProducts,
  };
}

export async function getProductPageData(slug: string): Promise<ProductPageData | null> {
  const data = await fetchJson<ApiProductResponse>(`/products/${slug}/`);

  if (data) {
    return data;
  }

  const fallbackProduct = fallbackProducts.find((product) => product.slug === slug);

  if (!fallbackProduct) {
    return null;
  }

  return {
    product: fallbackProduct,
  };
}

export async function getAccountPageData(slug: string): Promise<AccountPageData | null> {
  const data = await fetchJson<ApiAccountResponse>(`/accounts/${slug}/`);

  if (data) {
    return data;
  }

  const fallbackAccount = fallbackAccounts.find((account) => account.slug === slug);

  if (!fallbackAccount) {
    return null;
  }

  return {
    account: fallbackAccount,
    relatedAccounts: fallbackAccounts.filter((account) => account.slug !== slug),
  };
}
