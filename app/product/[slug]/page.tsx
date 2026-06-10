import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ProductDetailClient } from './product-detail-client';
import { getProductPageData, getSiteSettings } from '@/lib/api';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getProductPageData(slug);

  if (!data) {
    return {
      title: 'محصول پیدا نشد | Axi Store',
    };
  }

  return {
    title: `${data.product.title} | Axi Store`,
    description: data.product.description.slice(0, 160),
    openGraph: {
      title: `${data.product.title} | Axi Store`,
      description: data.product.description.slice(0, 160),
      images: data.product.image ? [data.product.image] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [settings, data] = await Promise.all([getSiteSettings(), getProductPageData(slug)]);

  if (!data) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <Header settings={settings} />
      <ProductDetailClient product={data.product} />
      <Footer settings={settings} />
    </main>
  );
}
