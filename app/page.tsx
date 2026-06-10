import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { StatisticsSection } from '@/components/statistics-section';
import { AccountsSection } from '@/components/accounts-section';
import { ProductsSection } from '@/components/products-section';
import { AboutSection } from '@/components/about-section';
import { Footer } from '@/components/footer';
import { getHomeData } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const { settings, statistics, accounts, products } = await getHomeData();

  return (
    <main className="min-h-screen">
      <Header settings={settings} />
      <HeroSection />
      <StatisticsSection statistics={statistics} />
      <AccountsSection accounts={accounts} />
      <ProductsSection products={products} />
      <AboutSection />
      <Footer settings={settings} />
    </main>
  );
}
