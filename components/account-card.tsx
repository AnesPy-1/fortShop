'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Gem, Shirt, Shield, Gamepad2 } from 'lucide-react';
import { Account } from '@/lib/types';
import { formatPrice } from '@/lib/data';

interface AccountCardProps {
  account: Account;
  index?: number;
}

const statusConfig = {
  available: { label: 'موجود', className: 'bg-success/20 text-success border-success/30' },
  reserved: { label: 'رزرو شده', className: 'bg-warning/20 text-warning border-warning/30' },
  sold: { label: 'فروخته شده', className: 'bg-destructive/20 text-destructive border-destructive/30' },
};

export function AccountCard({ account, index = 0 }: AccountCardProps) {
  const status = statusConfig[account.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Link href={`/account/${account.slug}`} className="group block h-full">
        <div className="relative flex h-full flex-col bg-card rounded-3xl border border-border overflow-hidden card-hover">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden">
            {/* Placeholder gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5" />

            {/* Image */}
            <Image
              src={account.mainImage}
              alt={account.title}
              fill
              className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
              }}
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col p-5">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <div className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${status.className}`}>
                {status.label}
              </div>

              {account.saveTheWorld && (
                <div className="flex items-center gap-1.5 rounded-xl border border-accent/30 bg-accent/20 px-3 py-1.5 text-xs font-semibold text-accent">
                  <Gamepad2 className="w-3.5 h-3.5" />
                  STW
                </div>
              )}
            </div>

            {/* Title */}
            <h3 className="text-lg font-bold text-foreground mb-3 line-clamp-1 group-hover:text-primary transition-colors">
              {account.title}
            </h3>

            {/* Meta Info */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="flex flex-col items-center p-2 bg-secondary/50 rounded-xl">
                <Shirt className="w-4 h-4 text-primary mb-1" />
                <span className="text-xs text-muted-foreground">اسکین</span>
                <span className="text-sm font-bold text-foreground">{account.skinsCount}</span>
              </div>
              <div className="flex flex-col items-center p-2 bg-secondary/50 rounded-xl">
                <Gem className="w-4 h-4 text-primary mb-1" />
                <span className="text-xs text-muted-foreground">V-Bucks</span>
                <span className="text-sm font-bold text-foreground">{account.vbucks.toLocaleString('fa-IR')}</span>
              </div>
              <div className="flex flex-col items-center p-2 bg-secondary/50 rounded-xl">
                <Shield className="w-4 h-4 text-primary mb-1" />
                <span className="text-xs text-muted-foreground">ضمانت</span>
                <span className="text-sm font-bold text-foreground">{account.guarantee ? '✓' : '✗'}</span>
              </div>
            </div>

            {/* Price */}
            <div className="mt-auto flex items-center justify-between">
              <div className="flex flex-col">
                {account.basePrice && (
                  <span className="text-xs text-muted-foreground line-through">
                    {formatPrice(account.basePrice)} تومان
                  </span>
                )}
                <span className="text-xl font-extrabold text-primary">
                  {formatPrice(account.price)} تومان
                </span>
              </div>
              <div className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-xl text-primary text-sm font-semibold group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                جزئیات
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
