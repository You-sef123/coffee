import Link from "next/link";
import { Coffee, Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center md:items-start space-y-4 md:col-span-2">
            <Link href="/" className="flex items-center gap-2" prefetch={false}>
              <Coffee className="h-8 w-8" />
              <span className="font-headline text-xl font-bold">Arabica Coffee | قهوة عربية</span>
            </Link>
            <p className="max-w-xs text-center md:text-right text-primary-foreground/80">
              ملاذ لعشاق القهوة الأصيلة، حيث كل فنجان يحكي قصة.
            </p>
          </div>

          <div className="text-center md:text-right">
            <h3 className="font-headline text-lg font-semibold mb-4">أوقات العمل</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>السبت - الخميس: 8:00 صباحًا - 11:00 مساءً</li>
              <li>الجمعة: 2:00 ظهرًا - 12:00 منتصف الليل</li>
            </ul>
          </div>
          
          <div className="text-center md:text-right">
            <h3 className="font-headline text-lg font-semibold mb-4">تابعنا</h3>
            <div className="flex justify-center md:justify-end space-x-4 space-x-reverse">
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
          <p>&copy; {new Date().getFullYear()} Arabica Coffee | قهوة عربية. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
