'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, MessageSquare, Package, ShoppingBag } from 'lucide-react';

const navItems = [
  { icon: Home, label: 'خانه', href: '/', key: 'home' },
  { icon: ShoppingBag, label: 'اکانت‌ها', href: '/#accounts', key: 'accounts' },
  { icon: Package, label: 'محصولات', href: '/#products', key: 'products' },
  { icon: MessageSquare, label: 'رضایت', href: '/customers-review', key: 'reviews' },
] as const;

export function MobileNav() {
  const pathname = usePathname();
  const [hash, setHash] = useState('');

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);

    syncHash();
    window.addEventListener('hashchange', syncHash);
    window.addEventListener('popstate', syncHash);

    return () => {
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener('popstate', syncHash);
    };
  }, []);

  const activeKey = (() => {
    if (pathname === '/customers-review' || pathname === '/testimonials') {
      return 'reviews';
    }

    if (pathname === '/products' || pathname.startsWith('/product')) {
      return 'products';
    }

    if (pathname.startsWith('/account')) {
      return 'accounts';
    }

    if (pathname === '/' && hash === '#accounts') {
      return 'accounts';
    }

    if (pathname === '/' && hash === '#products') {
      return 'products';
    }

    return 'home';
  })();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 lg:hidden glass border-t border-border safe-area-inset-bottom">
      <div className="flex h-16 items-center justify-around">
        {navItems.map((item) => {
          const isActive = activeKey === item.key;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setHash(item.href.includes('#') ? `#${item.href.split('#')[1]}` : '')}
              className={`flex flex-col items-center justify-center gap-1 px-4 py-2 transition-colors ${
                isActive ? 'text-primary' : 'text-foreground'
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
