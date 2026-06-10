import { Account, Product, Testimonial, Statistic } from './types';

export const accounts: Account[] = [
  {
    id: '1',
    slug: 'og-skull-trooper',
    title: 'اکانت OG Skull Trooper',
    description: `این اکانت شامل یکی از نادرترین اسکین‌های بازی Fortnite یعنی Skull Trooper OG است. این اسکین در سال 2017 منتشر شد و تنها بازیکنانی که در آن زمان فعال بودند به آن دسترسی دارند.

ویژگی‌های خاص:
- Purple Glow نسخه OG
- تمامی استایل‌های اسکین فعال
- سابقه بازی از Season 1
- بدون هیچ Ban یا Warning

این اکانت برای کلکسیونرها و علاقه‌مندان به آیتم‌های نادر فورتنایت ایده‌آل است.`,
    price: 15000000,
    basePrice: 18000000,
    status: 'available',
    mainImage: '/accounts/skull-trooper.png',
    gallery: ['/accounts/skull-trooper.png', '/accounts/skull-trooper-2.png', '/accounts/skull-trooper-3.png'],
    vbucks: 2500,
    skinsCount: 156,
    saveTheWorld: true,
    saveTheWorldType: 'Ultimate Edition',
    emailChange: true,
    guarantee: true,
    guaranteeType: 'ضمانت مادام‌العمر',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20',
  },
  {
    id: '2',
    slug: 'renegade-raider-full',
    title: 'اکانت Renegade Raider فول',
    description: `اکانت فول با اسکین افسانه‌ای Renegade Raider از Season 1. این اسکین یکی از نادرترین و با ارزش‌ترین آیتم‌های فورتنایت محسوب می‌شود.

این اکانت شامل:
- Renegade Raider
- Raider's Revenge Pickaxe
- Aerial Assault Trooper
- بیش از 200 اسکین دیگر`,
    price: 25000000,
    status: 'available',
    mainImage: '/accounts/renegade-raider.png',
    gallery: ['/accounts/renegade-raider.png', '/accounts/renegade-raider-2.png'],
    vbucks: 5000,
    skinsCount: 245,
    saveTheWorld: true,
    saveTheWorldType: 'Limited Edition',
    emailChange: true,
    guarantee: true,
    guaranteeType: 'ضمانت 6 ماهه',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-18',
  },
  {
    id: '3',
    slug: 'black-knight-stacked',
    title: 'اکانت Black Knight استکت',
    description: `اکانت استکت شده با Battle Pass کامل Season 2. شامل تمامی آیتم‌های انحصاری از جمله Black Knight، Sparkle Specialist و بسیاری موارد دیگر.`,
    price: 12000000,
    basePrice: 14000000,
    status: 'available',
    mainImage: '/accounts/black-knight.png',
    gallery: ['/accounts/black-knight.png', '/accounts/black-knight-2.png', '/accounts/black-knight-3.png', '/accounts/black-knight-4.png'],
    vbucks: 1200,
    skinsCount: 189,
    saveTheWorld: false,
    emailChange: true,
    guarantee: true,
    guaranteeType: 'ضمانت 3 ماهه',
    createdAt: '2024-01-12',
    updatedAt: '2024-01-19',
  },
  {
    id: '4',
    slug: 'galaxy-skin-bundle',
    title: 'اکانت Galaxy Skin باندل',
    description: `اکانت با اسکین انحصاری Samsung Galaxy که دیگر قابل دریافت نیست. این اکانت شامل کل ست گلکسی و آیتم‌های همراه است.`,
    price: 8000000,
    status: 'reserved',
    mainImage: '/accounts/galaxy.png',
    gallery: ['/accounts/galaxy.png', '/accounts/galaxy-2.png'],
    vbucks: 3500,
    skinsCount: 98,
    saveTheWorld: false,
    emailChange: true,
    guarantee: true,
    guaranteeType: 'ضمانت 1 ماهه',
    createdAt: '2024-01-08',
    updatedAt: '2024-01-17',
  },
  {
    id: '5',
    slug: 'ikonik-exclusive',
    title: 'اکانت IKONIK انحصاری',
    description: `اکانت با اسکین IKONIK که انحصاری Samsung Galaxy S10 بود. شامل Scenario Emote معروف و آیتم‌های کامل ست.`,
    price: 6500000,
    status: 'available',
    mainImage: '/accounts/ikonik.png',
    gallery: ['/accounts/ikonik.png', '/accounts/ikonik-2.png', '/accounts/ikonik-3.png'],
    vbucks: 800,
    skinsCount: 75,
    saveTheWorld: false,
    emailChange: true,
    guarantee: true,
    guaranteeType: 'ضمانت 3 ماهه',
    createdAt: '2024-01-05',
    updatedAt: '2024-01-16',
  },
  {
    id: '6',
    slug: 'travis-scott-rare',
    title: 'اکانت Travis Scott نایاب',
    description: `اکانت با اسکین محدود Travis Scott از ایونت Astronomical. این اسکین دیگر در فروشگاه موجود نخواهد شد.`,
    price: 4500000,
    status: 'sold',
    mainImage: '/accounts/travis-scott.png',
    gallery: ['/accounts/travis-scott.png', '/accounts/travis-scott-2.png'],
    vbucks: 2000,
    skinsCount: 120,
    saveTheWorld: true,
    saveTheWorldType: 'Standard Edition',
    emailChange: true,
    guarantee: true,
    guaranteeType: 'ضمانت 3 ماهه',
    createdAt: '2024-01-03',
    updatedAt: '2024-01-15',
  },
  {
    id: '7',
    slug: 'minty-pickaxe-bundle',
    title: 'اکانت Minty Pickaxe باندل',
    description: `اکانت با Minty Pickaxe نادر و مجموعه‌ای از بهترین اسکین‌های فصل‌های مختلف. یک انتخاب عالی برای شروع.`,
    price: 3200000,
    status: 'available',
    mainImage: '/accounts/minty.png',
    gallery: ['/accounts/minty.png', '/accounts/minty-2.png'],
    vbucks: 1500,
    skinsCount: 85,
    saveTheWorld: false,
    emailChange: true,
    guarantee: true,
    guaranteeType: 'ضمانت 1 ماهه',
    createdAt: '2024-01-02',
    updatedAt: '2024-01-14',
  },
  {
    id: '8',
    slug: 'wonder-skin-pack',
    title: 'اکانت Wonder Skin پک',
    description: `اکانت شامل اسکین انحصاری Wonder که از Honor Guard Promotion بود. یکی از نادرترین اسکین‌های پروموشنال.`,
    price: 7800000,
    status: 'available',
    mainImage: '/accounts/wonder.png',
    gallery: ['/accounts/wonder.png', '/accounts/wonder-2.png', '/accounts/wonder-3.png'],
    vbucks: 4200,
    skinsCount: 167,
    saveTheWorld: true,
    saveTheWorldType: 'Deluxe Edition',
    emailChange: true,
    guarantee: true,
    guaranteeType: 'ضمانت 6 ماهه',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-13',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    customerName: 'علی',
    text: 'عالی بود! اکانت سالم و طبق توضیحات بود. پشتیبانی هم خیلی سریع جواب داد.',
    screenshot: '/testimonials/testimonial-1.png',
    date: '1402/10/15',
    telegramLink: 'https://t.me/axistore',
  },
  {
    id: '2',
    customerName: 'محمد',
    text: 'دومین خریدم از این فروشگاه بود. هر دو بار راضی بودم. قیمت‌ها هم نسبت به بقیه مناسب‌تره.',
    screenshot: '/testimonials/testimonial-2.png',
    date: '1402/10/12',
    telegramLink: 'https://t.me/axistore',
  },
  {
    id: '3',
    customerName: 'سارا',
    text: 'ضمانت واقعی و معتبر. مشکلی پیش اومد و سریع حلش کردن. ممنون از تیم Axi Store.',
    screenshot: '/testimonials/testimonial-3.png',
    date: '1402/10/08',
    telegramLink: 'https://t.me/axistore',
  },
  {
    id: '4',
    customerName: 'امیر',
    text: 'بهترین فروشگاه اکانت فورتنایت که باهاش کار کردم. صد در صد توصیه میکنم.',
    screenshot: '/testimonials/testimonial-4.png',
    date: '1402/10/05',
    telegramLink: 'https://t.me/axistore',
  },
  {
    id: '5',
    customerName: 'نیما',
    text: 'خیلی سریع ایمیل رو عوض کردم و اکانت کاملاً امن شد. خیالم راحته.',
    screenshot: '/testimonials/testimonial-5.png',
    date: '1402/10/01',
    telegramLink: 'https://t.me/axistore',
  },
  {
    id: '6',
    customerName: 'رضا',
    text: 'اکانت OG خریدم و عالی بود. تمام اسکین‌ها طبق لیست موجود بودن.',
    screenshot: '/testimonials/testimonial-6.png',
    date: '1402/09/28',
    telegramLink: 'https://t.me/axistore',
  },
];

export const statistics: Statistic[] = [
  {
    id: '1',
    title: 'فروش موفق',
    value: '2,847',
    suffix: '+',
    icon: 'shopping-cart',
  },
  {
    id: '2',
    title: 'تعداد اکانت',
    value: '500',
    suffix: '+',
    icon: 'users',
  },
  {
    id: '3',
    title: 'رضایت مشتریان',
    value: '99',
    suffix: '%',
    icon: 'star',
  },
  {
    id: '4',
    title: 'کاربران فعال',
    value: '12,500',
    suffix: '+',
    icon: 'trending-up',
  },
];

export const products: Product[] = [];

export function getAccountBySlug(slug: string): Account | undefined {
  return accounts.find(account => account.slug === slug);
}

export function getRelatedAccounts(currentSlug: string, limit: number = 4): Account[] {
  return accounts.filter(account => account.slug !== currentSlug && account.status === 'available').slice(0, limit);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('fa-IR').format(price);
}
