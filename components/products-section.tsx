'use client';

import { motion } from 'framer-motion';
import type { Product } from '@/lib/types';
import { ProductCard } from './product-card';

interface ProductsSectionProps {
  products: Product[];
}

export function ProductsSection({ products }: ProductsSectionProps) {
  return (
    <section id="products" className="relative overflow-hidden py-24">
      <div className="absolute top-1/3 left-0 h-[360px] w-[360px] rounded-full bg-primary/10 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-[280px] w-[280px] rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative container mx-auto max-w-[1280px] px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            آیتم‌ها و سرویس‌ها
          </span>
          <h2 className="mb-4 text-3xl font-extrabold text-foreground sm:text-4xl lg:text-5xl">
            محصولات <span className="gradient-text">مجازی</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            سرویس‌ها و محصولات دیجیتال منتخب با قیمت شفاف، خرید مستقیم از تلگرام و تحویل سریع
          </p>
        </motion.div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-border bg-card p-8 text-center text-muted-foreground">
            هنوز محصول مجازی فعالی ثبت نشده است.
          </div>
        )}
      </div>
    </section>
  );
}
