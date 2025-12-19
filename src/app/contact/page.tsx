'use client';
import Image from "next/image";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";

const content = {
  en: {
    title: "Contact Us",
    subtitle: "We'd love to hear from you. Whether you have a question or a suggestion, we're here to help.",
    formTitle: "Send us a message",
    contactInfoTitle: "Contact Information",
    address: "Prince Muhammad Bin Abdulaziz Rd, Riyadh, Saudi Arabia",
    phone: "+966 11 123 4567",
    email: "hello@arabicacoffee.com",
    followUs: "Follow Us"
  },
  ar: {
    title: "تواصل معنا",
    subtitle: "نحب أن نسمع منك. سواء كان لديك سؤال أو اقتراح، نحن هنا للمساعدة.",
    formTitle: "أرسل لنا رسالة",
    contactInfoTitle: "معلومات الاتصال",
    address: "طريق الأمير محمد بن عبد العزيز، الرياض، المملكة العربية السعودية",
    phone: "+٩٦٦ ١١ ١٢٣ ٤٥٦٧",
    email: "hello@arabicacoffee.com",
    followUs: "تابعنا"
  }
}

export default function ContactPage() {
  const { language } = useLanguage();
  const c = content[language];
  const mapImage = PlaceHolderImages.find(p => p.id === 'contact-map');

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-headline text-primary">
            {c.title}
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
            {c.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-card p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-headline text-primary mb-6">{c.formTitle}</h2>
            <ContactForm />
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-headline text-primary mb-6">{c.contactInfoTitle}</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <MapPin className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="text-lg">{c.address}</span>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="text-lg" dir="ltr">{c.phone}</span>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="text-lg">{c.email}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
                <h3 className="text-2xl font-headline text-primary">{c.followUs}</h3>
                <div className={`flex space-x-4 ${language === 'ar' ? 'space-x-reverse' : ''}`}>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Facebook">
                    <Facebook className="h-7 w-7" />
                  </Link>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram">
                    <Instagram className="h-7 w-7" />
                  </Link>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Twitter">
                    <Twitter className="h-7 w-7" />
                  </Link>
                </div>
            </div>
            
            {mapImage && (
              <div className="rounded-xl overflow-hidden shadow-lg">
                <Image
                  src={mapImage.imageUrl}
                  alt="Cafe location map"
                  width={600}
                  height={450}
                  className="w-full"
                  data-ai-hint={mapImage.imageHint}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
