'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, Quote } from 'lucide-react';
import type { Testimonial } from '@/lib/types';

interface TestimonialsClientProps {
  testimonials: Testimonial[];
}

export function TestimonialsClient({ testimonials }: TestimonialsClientProps) {
  const [selectedTestimonial, setSelectedTestimonial] = useState<string | null>(null);

  return (
    <div className="pt-24 pb-16">
      {/* Background Effects */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[200px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative container mx-auto px-4 lg:px-8 max-w-[1280px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-semibold mb-4">
            نظرات مشتریان
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            رضایت <span className="gradient-text">مشتریان</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            نظرات واقعی مشتریانی که از Axi Store خرید کرده‌اند
          </p>
        </motion.div>

        {/* Masonry Grid */}
        {testimonials.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="break-inside-avoid"
              >
                <div className="group relative bg-card rounded-3xl border border-border overflow-hidden card-hover">
                  <div
                    className="relative aspect-[4/5] cursor-pointer"
                    onClick={() => setSelectedTestimonial(testimonial.id)}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5" />

                    <Image
                      src={testimonial.screenshot || '/placeholder.svg'}
                      alt={`نظر ${testimonial.customerName}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

                    <div className="absolute top-4 right-4 w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                      <Quote className="w-5 h-5 text-primary" />
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-foreground">{testimonial.customerName}</span>
                      <span className="text-xs text-muted-foreground">{testimonial.date || '-'}</span>
                    </div>

                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {testimonial.text}
                    </p>

                    {testimonial.telegramLink && (
                      <Link
                        href={testimonial.telegramLink}
                        target="_blank"
                        className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:underline"
                      >
                        مشاهده در تلگرام
                        <ExternalLink className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-border bg-card p-8 text-center text-muted-foreground">
            هنوز رضایت مشتری منتشر نشده است.
          </div>
        )}
      </div>

      {/* Modal Preview */}
      <AnimatePresence>
        {selectedTestimonial && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedTestimonial(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedTestimonial(null)}
              className="absolute top-4 left-4 p-3 bg-card/50 hover:bg-card rounded-full text-foreground transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Image */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-lg aspect-[4/5]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Placeholder gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5 rounded-2xl" />

              <Image
              src={testimonials.find((t) => t.id === selectedTestimonial)?.screenshot || '/placeholder.svg'}
                alt="تصویر رضایت‌نامه"
                fill
                className="object-contain rounded-2xl"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
