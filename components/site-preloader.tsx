'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Crosshair, ShieldCheck, Zap } from 'lucide-react';

export function SitePreloader() {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    let loaded = document.readyState === 'complete';
    const startedAt = window.performance.now();

    const markLoaded = () => {
      loaded = true;
      setProgress(100);
    };

    const progressTimer = window.setInterval(() => {
      setProgress((current) => {
        if (loaded) {
          return 100;
        }

        return Math.min(current + Math.random() * 14, 92);
      });
    }, 160);

    const closeTimer = window.setInterval(() => {
      const minimumTimePassed = window.performance.now() - startedAt > 1450;

      if (loaded && minimumTimePassed) {
        setIsVisible(false);
        window.clearInterval(closeTimer);
      }
    }, 120);

    if (loaded) {
      setProgress(100);
    } else {
      window.addEventListener('load', markLoaded, { once: true });
    }

    return () => {
      window.clearInterval(progressTimer);
      window.clearInterval(closeTimer);
      window.removeEventListener('load', markLoaded);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02, filter: 'blur(8px)' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] overflow-hidden bg-background text-foreground"
        >
          <div className="preloader-grid absolute inset-0 opacity-35" />
          <div className="preloader-scan absolute inset-0" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />

          <div className="relative flex min-h-dvh items-center justify-center px-5">
            <div className="w-full max-w-[520px]">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="relative mx-auto flex aspect-square w-full max-w-[300px] items-center justify-center sm:max-w-[360px]"
              >
                <div className="absolute inset-4 rotate-3 border border-primary/35 bg-primary/5 shadow-[0_0_40px_oklch(0.6_0.25_285_/_25%)]" />
                <div className="absolute inset-9 -rotate-6 border border-accent/30 bg-card/70" />

                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border border-dashed border-primary/40"
                />

                <motion.div
                  animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative h-[82%] w-[82%]"
                >
                  <Image
                    src="/accounts/harley-quinn.png"
                    alt="Axi Store"
                    fill
                    priority
                    sizes="320px"
                    className="object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.55)]"
                  />
                </motion.div>

                <div className="absolute right-4 top-8 flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/35 bg-card/85 text-primary shadow-[0_0_24px_oklch(0.6_0.25_285_/_24%)]">
                  <Zap className="h-5 w-5" />
                </div>
                <div className="absolute bottom-10 left-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-success/35 bg-card/85 text-success shadow-[0_0_24px_oklch(0.72_0.2_145_/_20%)]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
              </motion.div>

              <motion.div
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.12, ease: 'easeOut' }}
                className="mt-8 text-center"
              >
                <div className="mb-3 inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/15 px-4 py-2 text-xs font-bold text-primary">
                  <Crosshair className="h-4 w-4" />
                  آماده‌سازی فروشگاه
                </div>
                <div className="text-4xl font-extrabold tracking-normal text-foreground sm:text-5xl">
                  AXI <span className="gradient-text">STORE</span>
                </div>
                <div className="mx-auto mt-5 h-3 max-w-sm overflow-hidden rounded-full border border-border bg-secondary">
                  <motion.div
                    className="h-full rounded-full bg-primary shadow-[0_0_22px_oklch(0.6_0.25_285_/_55%)]"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                  />
                </div>
                <div className="mt-3 font-mono text-sm font-bold text-primary">
                  {Math.round(progress).toLocaleString('fa-IR')}٪
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
