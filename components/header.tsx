'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Send } from 'lucide-react';
import type { SiteSettings } from '@/lib/types';

const menuItems = [
  { label: 'خانه', href: '/' },
  { label: 'اکانت‌ها', href: '/#accounts' },
  { label: 'محصولات مجازی', href: '/#products' },
  { label: 'رضایت مشتریان', href: '/customers-review' },
  { label: 'درباره ما', href: '/#about' },
  { label: 'تماس با ما', href: '/#contact' },
];

interface HeaderProps {
  settings?: SiteSettings | null;
}

export function Header({ settings }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const supportTelegramLink = settings?.supportTelegramLink ?? 'https://t.me/axistore';
  const siteName = settings?.siteName ?? 'Axi Store';
  const logoUrl = settings?.logo ?? null;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 h-20 transition-all duration-300 ${
          isScrolled ? 'glass' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto h-full px-4 lg:px-8 max-w-[1280px]">
          <div className="flex items-center justify-between h-full">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 flex items-center justify-center overflow-hidden rounded-lg">
                <div className="absolute inset-0 bg-primary/20 rounded-lg blur-md group-hover:bg-primary/30 transition-all" />
                {logoUrl ? (
                  <Image src={logoUrl} alt={siteName} fill className="relative object-contain p-1" />
                ) : (
                  <span className="relative text-2xl font-extrabold gradient-text">A</span>
                )}
              </div>
              <span className="text-xl font-extrabold text-foreground hidden sm:block">
                {siteName}
              </span>
            </Link>

            {/* Desktop Menu */}
            <nav className="hidden lg:flex items-center gap-8">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground transition-colors relative group text-sm font-semibold"
                >
                  {item.label}
                  <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </nav>

            {/* Telegram Button */}
            <div className="flex items-center gap-4">
              <Link
                href={supportTelegramLink}
                target="_blank"
                className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded-xl text-primary font-semibold text-sm transition-all hover:glow-primary-sm"
              >
                <Send className="w-4 h-4" />
                پشتیبانی
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-foreground"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 right-0 left-0 z-40 glass lg:hidden"
          >
            <nav className="container mx-auto px-4 py-6 max-w-[1280px]">
              <div className="flex flex-col gap-4">
                {menuItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-foreground hover:text-primary transition-colors py-2 font-semibold"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href={supportTelegramLink}
                  target="_blank"
                  className="flex items-center justify-center gap-2 px-5 py-3 bg-primary hover:bg-primary/90 rounded-xl text-primary-foreground font-semibold transition-all mt-2"
                >
                  <Send className="w-4 h-4" />
                  پشتیبانی تلگرام
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
