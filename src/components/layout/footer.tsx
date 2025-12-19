'use client';
import Link from "next/link";
import { Coffee, Facebook, Instagram, Twitter } from "lucide-react";
import { useLanguage } from "@/context/language-context";

const content = {
  en: {
    tagline: "A haven for authentic coffee lovers, where every cup tells a story.",
    hoursTitle: "Opening Hours",
    hours: [
      "Saturday - Thursday: 8:00 AM - 11:00 PM",
      "Friday: 2:00 PM - 12:00 AM"
    ],
    followUs: "Follow Us",
    copyright: "Arabica Coffee. All rights reserved."
  },
  ar: {
    tagline: "ملاذ لعشاق القهوة الأصيلة، حيث كل فنجان يحكي قصة.",
    hoursTitle: "أوقات العمل",
    hours: [
      "السبت - الخميس: 8:00 صباحًا - 11:00 مساءً",
      "الجمعة: 2:00 ظهرًا - 12:00 منتصف الليل"
    ],
    followUs: "تابعنا",
    copyright: "قهوة عربية. جميع الحقوق محفوظة."
  }
}

export default function Footer() {
  const { language } = useLanguage();
  const c = content[language];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className={`flex flex-col space-y-4 md:col-span-2 ${language === 'ar' ? 'items-center md:items-start' : 'items-center md:items-start'}`}>
            <Link href="/" className="flex items-center gap-2" prefetch={false}>
              <Coffee className="h-8 w-8" />
              <span className="font-headline text-xl font-bold">Arabica Coffee | قهوة عربية</span>
            </Link>
            <p className={`max-w-xs text-primary-foreground/80 ${language === 'ar' ? 'text-center md:text-right' : 'text-center md:text-left'}`}>
              {c.tagline}
            </p>
          </div>

          <div className={language === 'ar' ? 'text-center md:text-right' : 'text-center md:text-left'}>
            <h3 className="font-headline text-lg font-semibold mb-4">{c.hoursTitle}</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>{c.hours[0]}</li>
              <li>{c.hours[1]}</li>
            </ul>
          </div>
          
          <div className={language === 'ar' ? 'text-center md:text-right' : 'text-center md:text-left'}>
            <h3 className="font-headline text-lg font-semibold mb-4">{c.followUs}</h3>
            <div className={`flex justify-center md:justify-start space-x-4 ${language === 'ar' ? 'space-x-reverse' : ''}`}>
              <Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors" aria-label="Facebook">
                <Facebook className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors" aria-label="Instagram">
                <Instagram className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors" aria-label="Twitter">
                <Twitter className="h-6 w-6" />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-primary-foreground/20 pt-6 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} {c.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
