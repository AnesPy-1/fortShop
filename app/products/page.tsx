import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ProductsSection } from '@/components/products-section';
import { getProductsPageData, getSiteSettings } from '@/lib/api';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'محصولات مجازی | Axi Store',
  description: 'محصولات و سرویس‌های مجازی Axi Store با خرید مستقیم از تلگرام',
};

export default async function ProductsPage() {
  const [settings, { products }] = await Promise.all([getSiteSettings(), getProductsPageData()]);

  return (
    <main className="min-h-screen">
      <Header settings={settings} />
      <div className="pt-8">
        <ProductsSection products={products} />
      </div>
      <Footer settings={settings} />
    </main>
  );
}
