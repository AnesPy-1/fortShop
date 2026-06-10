import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function NotFound() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center px-4">
          {/* 404 Text */}
          <h1 className="text-8xl sm:text-9xl font-extrabold gradient-text text-glow mb-4">
            404
          </h1>

          {/* Title */}
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            صفحه یافت نشد
          </h2>

          {/* Description */}
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            متأسفانه صفحه‌ای که به دنبال آن هستید وجود ندارد یا حذف شده است.
          </p>

          {/* Button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 rounded-2xl font-semibold text-primary-foreground transition-all glow-primary"
          >
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
      <Footer />
    </main>
  );
}
