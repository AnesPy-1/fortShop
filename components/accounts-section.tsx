'use client';

import { motion } from 'framer-motion';
import type { Account } from '@/lib/types';
import { AccountCard } from './account-card';

interface AccountsSectionProps {
  accounts: Account[];
}

export function AccountsSection({ accounts }: AccountsSectionProps) {
  return (
    <section id="accounts" className="relative py-24 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[120px]" />

      <div className="relative container mx-auto px-4 lg:px-8 max-w-[1280px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-semibold mb-4">
            اکانت‌های ویژه
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            اکانت‌های <span className="gradient-text">فورتنایت</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            مجموعه‌ای از بهترین و نادرترین اکانت‌های فورتنایت با ضمانت معتبر و امکان تغییر ایمیل
          </p>
        </motion.div>

        {/* Accounts Grid */}
        {accounts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {accounts.map((account, index) => (
              <AccountCard key={account.id} account={account} index={index} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-border bg-card p-8 text-center text-muted-foreground">
            هنوز اکانتی در دیتابیس ثبت نشده است.
          </div>
        )}
      </div>
    </section>
  );
}
