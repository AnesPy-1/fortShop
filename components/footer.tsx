'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Send, MessageCircle, Camera, ExternalLink } from 'lucide-react';
import type { SiteSettings } from '@/lib/types';

interface FooterProps {
  settings?: SiteSettings | null;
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

export function Footer({ settings }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const resolvedSettings = settings ?? fallbackSettings;
  const supportLink = resolvedSettings.supportTelegramLink || fallbackSettings.supportTelegramLink;
  const testimonialsLink = resolvedSettings.testimonialsChannelUrl || fallbackSettings.testimonialsChannelUrl;

  const footerLinks = {
    quickLinks: [
      { label: 'رضایت مشتریان', href: '/customers-review' },
    ],
    support: [
      { label: 'پشتیبانی تلگرام', href: supportLink || '#', external: true },
      { label: 'رضایت مشتریان', href: testimonialsLink || '#', external: true },
    ],
    social: [
      { label: 'تلگرام', href: supportLink || '#', icon: Send },
      { label: 'اینستاگرام', href: 'https://instagram.com/axistore', icon: Camera },
      { label: 'واتساپ', href: 'https://wa.me/989123456789', icon: MessageCircle },
    ],
  };

  return (
    <footer id="contact" className="relative pt-24 pb-8 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="relative container mx-auto px-4 lg:px-8 max-w-[1280px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10 flex items-center justify-center overflow-hidden rounded-lg">
                <div className="absolute inset-0 bg-primary/20 rounded-lg blur-md" />
                {resolvedSettings.logo ? (
                  <Image src={resolvedSettings.logo} alt={resolvedSettings.siteName} fill className="relative object-contain p-1" />
                ) : (
                  <span className="relative text-2xl font-extrabold gradient-text">A</span>
                )}
              </div>
              <span className="text-xl font-extrabold text-foreground">{resolvedSettings.siteName}</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              {resolvedSettings.siteDescription || 'بزرگ‌ترین فروشگاه اکانت‌های فورتنایت با ضمانت معتبر و پشتیبانی ۲۴ ساعته.'}
            </p>
            <div className="flex items-center gap-3">
              {footerLinks.social.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  className="w-10 h-10 bg-card border border-border rounded-xl flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all"
                  aria-label={item.label}
                >
                  <item.icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-foreground font-bold mb-6">دسترسی سریع</h3>
            <ul className="space-y-4">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-foreground font-bold mb-6">پشتیبانی</h3>
            <ul className="space-y-4">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-1"
                  >
                    {link.label}
                    {link.external && <ExternalLink className="w-3 h-3" />}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-foreground font-bold mb-6">ارتباط با ما</h3>
            <div className="space-y-4">
              <p className="text-muted-foreground text-sm">برای خرید و مشاوره با ما در تماس باشید:</p>
              <Link
                href={supportLink}
                target="_blank"
                className="flex items-center gap-2 px-4 py-3 bg-primary/10 border border-primary/30 rounded-xl text-primary font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-all w-full justify-center"
              >
                <Send className="w-4 h-4" />
                پشتیبانی تلگرام
              </Link>
              <p className="text-muted-foreground text-xs">پشتیبانی آنلاین ۲۴ ساعته</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              © {currentYear} {resolvedSettings.siteName}. تمامی حقوق محفوظ است.
            </p>
            <div dir="ltr" className="flex items-center gap-2 text-left text-sm">
              <span className="text-muted-foreground">made with</span>
              <span className="text-rose-400">❤️</span>
              <span className="text-muted-foreground">by</span>
              <Link
                href={resolvedSettings.footerCreditTelegramLink || fallbackSettings.footerCreditTelegramLink}
                target="_blank"
                className="text-violet-400 font-semibold hover:text-violet-300 transition-colors"
              >
                @{resolvedSettings.footerCreditTelegramUsername || fallbackSettings.footerCreditTelegramUsername}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
