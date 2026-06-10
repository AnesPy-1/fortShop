'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Send, Shirt, Gem, Shield, Mail, Gamepad2, Award, ArrowLeft } from 'lucide-react';
import type { Account } from '@/lib/types';
import { formatPrice } from '@/lib/data';
import { ImageGallery } from '@/components/image-gallery';
import { AccountCard } from '@/components/account-card';

interface AccountDetailClientProps {
  account: Account;
  relatedAccounts: Account[];
}

const statusConfig = {
  available: { label: 'موجود', className: 'bg-success/20 text-success border-success/30' },
  reserved: { label: 'رزرو شده', className: 'bg-warning/20 text-warning border-warning/30' },
  sold: { label: 'ناموجود', className: 'bg-destructive/20 text-destructive border-destructive/30' },
};

export function AccountDetailClient({ account, relatedAccounts }: AccountDetailClientProps) {
  const status = statusConfig[account.status];
  const purchaseLink = account.telegramPostUrl || 'https://t.me/axistore';
  const purchaseDisabled = account.status !== 'available';

  const specifications = [
    { icon: Shirt, label: 'تعداد اسکین', value: account.skinsCount.toString() },
    { icon: Gem, label: 'V-Bucks', value: account.vbucks.toLocaleString('fa-IR') },
    { icon: Gamepad2, label: 'Save The World', value: account.saveTheWorld ? (account.saveTheWorldType || 'بله') : 'خیر' },
    { icon: Mail, label: 'تغییر ایمیل', value: account.emailChange ? 'بله' : 'خیر' },
    { icon: Shield, label: 'ضمانت', value: account.guarantee ? 'بله' : 'خیر' },
    { icon: Award, label: 'نوع ضمانت', value: account.guaranteeType || '-' },
  ];

  return (
    <div className="pt-24 pb-16">
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[200px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative container mx-auto px-4 lg:px-8 max-w-[1280px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            href="/#accounts"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            بازگشت به اکانت‌ها
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ImageGallery images={account.gallery} title={account.title} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <div className={`inline-flex px-3 py-1.5 rounded-xl text-sm font-semibold border mb-4 ${status.className}`}>
                {status.label}
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
                {account.title}
              </h1>
            </div>

            <div className="p-6 bg-card rounded-3xl border border-border">
              <h3 className="text-lg font-bold text-foreground mb-4">مشخصات اکانت</h3>
              <div className="grid grid-cols-2 gap-4">
                {specifications.map((spec, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-2xl">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <spec.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">{spec.label}</div>
                      <div className="text-sm font-bold text-foreground">{spec.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:sticky lg:top-24 p-6 bg-card rounded-3xl border border-border">
              <div className="mb-6">
                {account.basePrice && (
                  <div className="text-muted-foreground line-through text-lg mb-1">
                    {formatPrice(account.basePrice)} تومان
                  </div>
                )}
                <div className="text-4xl font-extrabold text-primary">
                  {formatPrice(account.price)}
                  <span className="text-lg text-muted-foreground mr-2">تومان</span>
                </div>
              </div>

              <div className="space-y-3">
                <Link
                  href={purchaseDisabled ? 'https://t.me/axistore' : purchaseLink}
                  target="_blank"
                  className={`flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-semibold text-lg transition-all ${
                    account.status === 'available'
                      ? 'bg-primary hover:bg-primary/90 text-primary-foreground glow-primary'
                      : 'bg-muted text-muted-foreground cursor-not-allowed'
                  }`}
                >
                  <Send className="w-5 h-5" />
                  {account.status === 'available' ? 'خرید از تلگرام' : status.label}
                </Link>
                <p className="text-center text-xs text-muted-foreground">
                  برای خرید این اکانت، لینک پست تلگرام را باز کنید و با پشتیبانی در ارتباط باشید.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12"
        >
          <div className="p-6 bg-card rounded-3xl border border-border">
            <h2 className="text-2xl font-bold text-foreground mb-4">توضیحات</h2>
            <div className="prose prose-invert max-w-none">
              {account.description.split('\n').map((paragraph, index) => (
                <p key={index} className="text-muted-foreground leading-relaxed mb-4 last:mb-0">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </motion.div>

        {relatedAccounts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16"
          >
            <h2 className="text-2xl font-bold text-foreground mb-8">اکانت‌های مشابه</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedAccounts.map((relatedAccount, index) => (
                <AccountCard key={relatedAccount.id} account={relatedAccount} index={index} />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
