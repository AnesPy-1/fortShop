import { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { TestimonialsClient } from './testimonials-client';
import { getSiteSettings, getTestimonialsPageData } from '@/lib/api';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'رضایت مشتریان | Axi Store',
  description: 'نظرات و رضایت‌نامه‌های مشتریان Axi Store - بزرگ‌ترین فروشگاه اکانت فورتنایت',
  openGraph: {
    title: 'رضایت مشتریان | Axi Store',
    description: 'نظرات و رضایت‌نامه‌های مشتریان Axi Store - بزرگ‌ترین فروشگاه اکانت فورتنایت',
  },
};

export default async function TestimonialsPage() {
  const [settings, { testimonials }] = await Promise.all([getSiteSettings(), getTestimonialsPageData()]);

  return (
    <main className="min-h-screen">
      <Header settings={settings} />
      <TestimonialsClient testimonials={testimonials} />
      <Footer settings={settings} />
    </main>
  );
}
