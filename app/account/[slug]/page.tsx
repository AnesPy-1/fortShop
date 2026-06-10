import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { AccountDetailClient } from './account-detail-client';
import { getAccountPageData, getSiteSettings } from '@/lib/api';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getAccountPageData(slug);

  if (!data) {
    return {
      title: 'اکانت یافت نشد | Axi Store',
    };
  }

  return {
    title: `${data.account.title} | Axi Store`,
    description: data.account.description.slice(0, 160),
    openGraph: {
      title: `${data.account.title} | Axi Store`,
      description: data.account.description.slice(0, 160),
      images: [data.account.mainImage],
    },
  };
}

export default async function AccountDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [settings, data] = await Promise.all([getSiteSettings(), getAccountPageData(slug)]);

  if (!data) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <Header settings={settings} />
      <AccountDetailClient account={data.account} relatedAccounts={data.relatedAccounts} />
      <Footer settings={settings} />
    </main>
  );
}
