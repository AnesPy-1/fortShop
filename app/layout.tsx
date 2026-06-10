import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import './globals.css'
import { MobileNav } from '@/components/mobile-nav'
import { SitePreloader } from '@/components/site-preloader'
import { getSiteSettings } from '@/lib/api'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = `${settings.siteName} | فروشگاه اکانت فورتنایت`;
  const description =
    settings.siteDescription || 'بزرگ‌ترین فروشگاه اکانت‌های فورتنایت با امکان تغییر ایمیل و ضمانت معتبر';
  const favicon = settings.favicon || '/icon.svg';

  return {
    title,
    description,
    generator: 'v0.app',
    keywords: ['فورتنایت', 'اکانت فورتنایت', 'خرید اکانت', 'Fortnite', 'Fortnite Account', settings.siteName],
    openGraph: {
      title,
      description,
      type: 'website',
      locale: 'fa_IR',
      images: settings.logo ? [{ url: settings.logo }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: settings.logo ? [settings.logo] : undefined,
    },
    icons: {
      icon: favicon,
      shortcut: favicon,
      apple: settings.logo || '/apple-icon.png',
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa" dir="rtl" className="bg-background">
      <body className="font-sans antialiased min-h-screen pb-16 lg:pb-0">
        <SitePreloader />
        {children}
        <MobileNav />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
