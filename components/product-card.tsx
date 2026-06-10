'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BadgePercent, Box, Layers, Send } from 'lucide-react';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/data';
import { getProductOriginalPrice, getProductPriceLabel } from '@/lib/product-pricing';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const originalPrice = getProductOriginalPrice(product);
  const hasVariants = product.variants.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Link href={`/product/${product.slug}`} className="group block h-full">
        <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card card-hover">
          <div className="relative aspect-square overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5" />

            {product.image && (
              <Image
                src={product.image}
                alt={product.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          </div>

          <div className="flex flex-1 flex-col p-5">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-xl border border-primary/30 bg-primary/20 px-3 py-1.5 text-xs font-semibold text-primary">
                <Box className="h-3.5 w-3.5" />
                محصول مجازی
              </div>

              {product.discountPercentage && (
                <div className="flex items-center gap-1.5 rounded-xl border border-success/30 bg-success/20 px-3 py-1.5 text-xs font-semibold text-success">
                  <BadgePercent className="h-3.5 w-3.5" />
                  {product.discountPercentage.toLocaleString('fa-IR')}٪ تخفیف
                </div>
              )}
            </div>

            <h3 className="mb-3 line-clamp-1 text-lg font-bold text-foreground transition-colors group-hover:text-primary">
              {product.title}
            </h3>

            <div className="mb-4 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-3 rounded-xl bg-secondary/50 p-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                  <Layers className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">تنوع</div>
                  <div className="text-sm font-bold text-foreground">
                    {hasVariants ? product.variants.length.toLocaleString('fa-IR') : 'ندارد'}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-secondary/50 p-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                  <Send className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">خرید</div>
                  <div className="text-sm font-bold text-foreground">تلگرام</div>
                </div>
              </div>
            </div>

            <div className="mt-auto flex items-center justify-between gap-4">
              <div className="flex min-w-0 flex-col">
                {originalPrice && (
                  <span className="text-xs text-muted-foreground line-through">
                    {formatPrice(originalPrice)} تومان
                  </span>
                )}
                <span className="text-xl font-extrabold text-primary">
                  {getProductPriceLabel(product)}
                </span>
              </div>
              <div className="shrink-0 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                جزئیات
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
