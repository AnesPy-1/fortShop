'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, BadgePercent, Box, Layers, Send, Sparkles } from 'lucide-react';
import type { Product, ProductVariant } from '@/lib/types';
import { formatPrice } from '@/lib/data';
import {
  getPrimaryVariantPrice,
  getVariantPriceLabel,
  getVariantSavingsPercentage,
} from '@/lib/product-pricing';

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const purchasableVariants = product.variants.filter((variant) => getPrimaryVariantPrice(variant));
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(purchasableVariants[0]?.id ?? null);

  const selectedVariant = useMemo<ProductVariant | null>(() => {
    return product.variants.find((variant) => variant.id === selectedVariantId) ?? purchasableVariants[0] ?? null;
  }, [product.variants, purchasableVariants, selectedVariantId]);

  const selectedVariantPrice = getPrimaryVariantPrice(selectedVariant);
  const hasVariants = purchasableVariants.length > 0;
  const finalPrice = selectedVariantPrice?.finalPrice ?? product.finalPrice ?? product.displayPrice;
  const originalPrice = selectedVariantPrice?.hasDiscount
    ? selectedVariantPrice.price
    : product.hasDiscount && product.basePrice
      ? product.basePrice
      : null;
  const discountPercentage =
    getVariantSavingsPercentage(selectedVariantPrice) ?? product.discountPercentage ?? null;

  return (
    <div className="pt-24 pb-16">
      <div className="fixed top-0 right-0 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[200px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-accent/10 blur-[150px] pointer-events-none" />

      <div className="relative container mx-auto max-w-[1280px] px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            بازگشت به محصولات مجازی
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
              <div className="relative aspect-square overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5" />
                {product.image && (
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-6"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-card/40 via-transparent to-transparent" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/20 px-3 py-1.5 text-sm font-semibold text-primary">
                <Box className="h-4 w-4" />
                محصول مجازی
              </div>
              <h1 className="mb-4 text-3xl font-extrabold text-foreground sm:text-4xl">
                {product.title}
              </h1>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {hasVariants && (
              <div className="rounded-3xl border border-border bg-card p-6">
                <div className="mb-4 flex items-center gap-2">
                  <Layers className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-bold text-foreground">انتخاب تنوع</h2>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {purchasableVariants.map((variant) => {
                    const variantPrice = getPrimaryVariantPrice(variant);
                    const isSelected = selectedVariant?.id === variant.id;

                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`rounded-2xl border p-4 text-right transition-all ${
                          isSelected
                            ? 'border-primary bg-primary/15 text-foreground glow-primary-sm'
                            : 'border-border bg-secondary/50 text-muted-foreground hover:border-primary/40 hover:text-foreground'
                        }`}
                      >
                        <div className="font-bold">{variant.title}</div>
                        <div className="mt-1 text-sm">{getVariantPriceLabel(variantPrice)}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="lg:sticky lg:top-24 rounded-3xl border border-border bg-card p-6">
              <div className="mb-6">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  {discountPercentage && (
                    <div className="inline-flex items-center gap-1.5 rounded-xl border border-success/30 bg-success/20 px-3 py-1.5 text-xs font-semibold text-success">
                      <BadgePercent className="h-3.5 w-3.5" />
                      {discountPercentage.toLocaleString('fa-IR')}٪ تخفیف
                    </div>
                  )}
                  {hasVariants && selectedVariant && (
                    <div className="inline-flex items-center gap-1.5 rounded-xl border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                      <Sparkles className="h-3.5 w-3.5" />
                      {selectedVariant.title}
                    </div>
                  )}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${selectedVariant?.id ?? 'direct'}-${finalPrice ?? 'unknown'}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    {originalPrice && (
                      <div className="mb-1 text-lg text-muted-foreground line-through">
                        {formatPrice(originalPrice)} تومان
                      </div>
                    )}
                    <div className="text-4xl font-extrabold text-primary">
                      {finalPrice != null ? formatPrice(finalPrice) : 'نامشخص'}
                      {finalPrice != null && <span className="mr-2 text-lg text-muted-foreground">تومان</span>}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <Link
                href={product.telegramPostUrl || 'https://t.me/axistore'}
                target="_blank"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-lg font-semibold text-primary-foreground transition-all hover:bg-primary/90 glow-primary"
              >
                <Send className="h-5 w-5" />
                خرید از تلگرام
              </Link>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                لینک خرید، پست مستقیم فروش این محصول در تلگرام را باز می‌کند.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
