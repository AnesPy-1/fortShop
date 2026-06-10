'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, Users, Star, TrendingUp } from 'lucide-react';
import type { Statistic } from '@/lib/types';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'shopping-cart': ShoppingCart,
  'users': Users,
  'star': Star,
  'trending-up': TrendingUp,
};

interface StatisticsSectionProps {
  statistics: Statistic[];
}

export function StatisticsSection({ statistics }: StatisticsSectionProps) {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-secondary/50" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="relative container mx-auto px-4 lg:px-8 max-w-[1280px]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {statistics.map((stat, index) => {
            const Icon = iconMap[stat.icon] || ShoppingCart;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="relative p-6 sm:p-8 bg-card rounded-3xl border border-border card-hover overflow-hidden">
                  {/* Glow Effect */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all" />

                  <div className="relative">
                    {/* Icon */}
                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-all">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>

                    {/* Value */}
                    <div className="text-3xl sm:text-4xl font-extrabold text-foreground mb-2">
                      {stat.value}
                      {stat.suffix && (
                        <span className="text-primary">{stat.suffix}</span>
                      )}
                    </div>

                    {/* Title */}
                    <div className="text-sm text-muted-foreground font-medium">
                      {stat.title}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
