'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, type PointerEvent } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ChevronDown, Gem, MailCheck, Shield, ShieldCheck, Zap } from 'lucide-react';

type PremiumHeroBackdropProps = {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  scrollOffset: MotionValue<number>;
};

type PremiumSkinProps = {
  src: string;
  alt: string;
  positionClass: string;
  sizeClass: string;
  factorX: number;
  factorY: number;
  duration: number;
};

function PremiumSkin({
  src,
  alt,
  positionClass,
  sizeClass,
  factorX,
  factorY,
  duration,
  mouseX,
  mouseY,
  scrollOffset,
}: PremiumSkinProps & PremiumHeroBackdropProps) {
  const translateX = useTransform(mouseX, (value) => value * factorX);
  const translateY = useTransform([mouseY, scrollOffset], (values: number[]) => {
    const [mouseValue = 0, scrollValue = 0] = values;
    return mouseValue * factorY + scrollValue;
  });

  return (
    <motion.div
      className={[
        'absolute z-[2] transform-gpu will-change-transform pointer-events-none select-none',
        positionClass,
      ].join(' ')}
      style={{ x: translateX, y: translateY }}
    >
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
        className="relative transform-gpu will-change-transform"
      >
        <div className="absolute inset-0 z-[1] flex items-center justify-center">
          <div className="h-[280px] w-[280px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,.26),transparent_72%)] blur-[105px] sm:h-[420px] sm:w-[420px] sm:blur-[125px]" />
        </div>

        <div className={['relative z-[2]', sizeClass].join(' ')}>
          <Image
            src={src}
            alt={alt}
            fill
            priority
            loading="eager"
            sizes="(max-width: 640px) 40vw, 300px"
            className="pointer-events-none select-none object-contain opacity-[0.08] blur-[0.5px] brightness-110 contrast-110 drop-shadow-[0_0_24px_rgba(139,92,246,0.15)] transform-gpu will-change-transform sm:opacity-[0.12]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

function PremiumHeroBackdrop({
  mouseX,
  mouseY,
  scrollOffset,
}: PremiumHeroBackdropProps) {
  return (
    <div aria-hidden className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
      <div className="absolute inset-0 bg-background" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,58,237,.28),transparent_38%),radial-gradient(circle_at_bottom_left,rgba(139,92,246,.22),transparent_32%),radial-gradient(circle_at_center,rgba(255,255,255,.05),transparent_42%),linear-gradient(180deg,rgba(5,5,7,.24)_0%,rgba(5,5,7,.68)_100%)]" />

      <div className="absolute top-[16%] right-[-18%] z-0 h-[320px] w-[320px] rounded-full bg-primary/35 blur-[110px] animate-pulse sm:top-1/4 sm:right-1/4 sm:h-[500px] sm:w-[500px] sm:blur-[150px]" />
      <div className="absolute bottom-[12%] left-[-18%] z-0 h-[300px] w-[300px] rounded-full bg-accent/25 blur-[95px] animate-pulse [animation-delay:1s] sm:bottom-1/4 sm:left-1/4 sm:h-[400px] sm:w-[400px] sm:blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 z-0 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[155px] sm:h-[600px] sm:w-[600px] sm:blur-[200px]" />

      <div
        className="absolute inset-0 z-[0] opacity-[0.08] sm:opacity-[0.06]"
        style={{
          backgroundImage: `linear-gradient(rgba(139, 92, 246, 0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(139, 92, 246, 0.5) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      <PremiumSkin
        src="/accounts/harley-quinn.png"
        alt="Harley Quinn"
        positionClass="top-[9%] left-[-10%] sm:top-[15%] sm:left-[8%]"
        sizeClass="h-[260px] w-[185px] sm:h-[420px] sm:w-[300px]"
        factorX={20}
        factorY={20}
        duration={8}
        mouseX={mouseX}
        mouseY={mouseY}
        scrollOffset={scrollOffset}
      />

      <PremiumSkin
        src="/accounts/billie-eilish.png"
        alt="Billie Eilish"
        positionClass="bottom-[7%] left-[-6%] sm:bottom-[12%] sm:left-[15%]"
        sizeClass="h-[240px] w-[175px] sm:h-[440px] sm:w-[320px]"
        factorX={35}
        factorY={35}
        duration={10}
        mouseX={mouseX}
        mouseY={mouseY}
        scrollOffset={scrollOffset}
      />

      <PremiumSkin
        src="/accounts/travis-scott.png"
        alt="Travis Scott"
        positionClass="top-[12%] right-[-10%] sm:top-[20%] sm:right-[10%]"
        sizeClass="h-[255px] w-[185px] sm:h-[430px] sm:w-[310px]"
        factorX={-25}
        factorY={-25}
        duration={12}
        mouseX={mouseX}
        mouseY={mouseY}
        scrollOffset={scrollOffset}
      />
    </div>
  );
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const { scrollY } = useScroll();

  const smoothMouseX = useSpring(mouseX, {
    stiffness: 40,
    damping: 20,
  });
  const smoothMouseY = useSpring(mouseY, {
    stiffness: 40,
    damping: 20,
  });
  const rawScrollOffset = useTransform(scrollY, (value) => value * 0.3);
  const scrollOffset = useSpring(rawScrollOffset, {
    stiffness: 40,
    damping: 20,
  });

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;

    const normalizedX = (event.clientX - rect.left) / rect.width - 0.5;
    const normalizedY = (event.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(normalizedX * 2);
    mouseY.set(normalizedY * 2);
  };

  const resetMouse = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetMouse}
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      <PremiumHeroBackdrop
        mouseX={smoothMouseX}
        mouseY={smoothMouseY}
        scrollOffset={scrollOffset}
      />

      <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_center,transparent_0%,rgba(5,5,7,.08)_68%,rgba(5,5,7,.5)_100%)]" />

      <div className="relative z-10 container mx-auto max-w-[1280px] px-4 pt-24 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2"
          >
            <Shield className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold text-primary">
              ضمانت معتبر، تحویل سریع و پشتیبانی واقعی
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 text-balance text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="text-foreground">خرید اکانت</span>
            <br />
            <span className="gradient-text text-glow">فورتنایت</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-10 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            بزرگ‌ترین فروشگاه اکانت‌های Fortnite با تمرکز روی اسکین‌های OG، Rare و Exclusive.
            تجربه‌ای حرفه‌ای برای کسانی که به دنبال دارایی‌های دیجیتال لوکس و مطمئن هستند.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col items-center gap-4 sm:flex-row"
          >
            <Link
              href="/#accounts"
              className="group relative rounded-2xl bg-primary px-8 py-4 font-semibold text-primary-foreground transition-all hover:scale-105 hover:bg-primary/90 glow-primary"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Zap className="h-5 w-5" />
                مشاهده اکانت‌ها
              </span>
            </Link>
            <Link
              href="https://t.me/axistore"
              target="_blank"
              className="rounded-2xl border border-border bg-secondary px-8 py-4 font-semibold text-foreground transition-all hover:border-primary/30 hover:bg-secondary/80"
            >
              ارتباط با پشتیبانی
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 flex flex-wrap justify-center gap-6 sm:gap-8"
          >
            {[
              { icon: ShieldCheck, text: 'ضمانت امنیت' },
              { icon: MailCheck, text: 'تغییر ایمیل' },
              { icon: Zap, text: 'تحویل فوری' },
              { icon: Gem, text: 'اکانت‌های نادر' },
            ].map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.text} className="flex items-center gap-2 text-muted-foreground">
                  <Icon className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">{feature.text}</span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs">اسکرول کنید</span>
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
