'use client';

import { motion } from 'framer-motion';
import { Shield, Mail, Clock, Award, Headphones, CreditCard } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'ضمانت امنیت',
    description: 'تمامی اکانت‌ها دارای ضمانت معتبر هستند و در صورت بروز هرگونه مشکل، پشتیبانی ما در کنار شماست.',
  },
  {
    icon: Mail,
    title: 'تغییر ایمیل',
    description: 'امکان تغییر ایمیل اکانت به ایمیل شخصی شما برای امنیت بیشتر و مالکیت کامل.',
  },
  {
    icon: Clock,
    title: 'تحویل فوری',
    description: 'بلافاصله پس از تایید پرداخت، اطلاعات اکانت به شما تحویل داده می‌شود.',
  },
  {
    icon: Award,
    title: 'اکانت‌های نادر',
    description: 'مجموعه‌ای از نادرترین و با ارزش‌ترین اکانت‌های فورتنایت در یک مکان.',
  },
  {
    icon: Headphones,
    title: 'پشتیبانی ۲۴/۷',
    description: 'تیم پشتیبانی ما به صورت شبانه‌روزی آماده پاسخگویی به سوالات شماست.',
  },
  {
    icon: CreditCard,
    title: 'پرداخت امن',
    description: 'پرداخت از طریق درگاه‌های امن بانکی با تضمین امنیت اطلاعات مالی شما.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-secondary/30" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      {/* Glow Effects */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[120px]" />

      <div className="relative container mx-auto px-4 lg:px-8 max-w-[1280px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-semibold mb-4">
            چرا Axi Store؟
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            درباره <span className="gradient-text">ما</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Axi Store بزرگ‌ترین و معتبرترین فروشگاه اکانت‌های فورتنایت با سال‌ها تجربه در این زمینه
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative h-full p-6 bg-card rounded-3xl border border-border card-hover overflow-hidden">
                {/* Glow Effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all" />

                <div className="relative">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-all">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
