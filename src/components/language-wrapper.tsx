'use client';

import { useLanguage } from "@/context/language-context";
import { ReactNode, useEffect } from "react";

export default function LanguageWrapper({ children }: { children: ReactNode }) {
  const { language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  return <html lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'}>{children}</html>;
}
