"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Coffee, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/language-context";
import { LanguageSwitcher } from "@/components/language-switcher";

const navLinks = {
  en: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/menu", label: "Menu" },
    { href: "/contact", label: "Contact Us" },
  ],
  ar: [
    { href: "/", label: "الرئيسية" },
    { href: "/about", label: "من نحن" },
    { href: "/menu", label: "القائمة" },
    { href: "/contact", label: "تواصل معنا" },
  ],
};

export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language } = useLanguage();
  const currentNavLinks = navLinks[language];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2" prefetch={false}>
          <Coffee className="h-7 w-7 text-primary" />
          <span className="font-headline text-lg sm:text-xl font-bold text-primary">
            Arabica Coffee | قهوة عربية
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-4 text-sm font-medium">
          {currentNavLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-headline text-lg transition-colors hover:text-primary",
                pathname === link.href ? "text-primary font-bold" : "text-foreground/80"
              )}
              prefetch={false}
            >
              {link.label}
            </Link>
          ))}
          <LanguageSwitcher />
        </nav>
        <div className="flex items-center gap-2 md:hidden">
            <LanguageSwitcher />
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side={language === 'ar' ? 'right' : 'left'} className="w-[300px] sm:w-[400px]">
                <div className="p-4">
                <div className="flex justify-between items-center mb-8">
                    <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                    <Coffee className="h-7 w-7 text-primary" />
                    <span className="font-headline text-xl font-bold text-primary">
                        Arabica Coffee
                    </span>
                    </Link>
                    <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                    <X className="h-6 w-6" />
                    <span className="sr-only">Close menu</span>
                    </Button>
                </div>

                <nav className="flex flex-col gap-6">
                    {currentNavLinks.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                            "font-headline text-2xl transition-colors hover:text-primary py-2",
                            pathname === link.href ? "text-primary font-bold" : "text-foreground/80"
                        )}
                        prefetch={false}
                    >
                        {link.label}
                    </Link>
                    ))}
                </nav>
                </div>
            </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
