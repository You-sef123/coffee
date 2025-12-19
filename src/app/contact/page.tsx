import Image from "next/image";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

export default function ContactPage() {
  const mapImage = PlaceHolderImages.find(p => p.id === 'contact-map');

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-headline text-primary">
            تواصل معنا
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
            يسعدنا سماع رأيك. سواء كان لديك سؤال أو اقتراح، نحن هنا للمساعدة.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-card p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-headline text-primary mb-6">أرسل لنا رسالة</h2>
            <ContactForm />
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-headline text-primary mb-6">معلومات التواصل</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <MapPin className="h-6 w-6 text-primary" />
                  <span className="text-lg">شارع الأمير محمد بن عبدالعزيز، الرياض، المملكة العربية السعودية</span>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-6 w-6 text-primary" />
                  <span className="text-lg" dir="ltr">+966 11 123 4567</span>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="h-6 w-6 text-primary" />
                  <span className="text-lg">hello@qahwaalarabi.com</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
                <h3 className="text-2xl font-headline text-primary">تابعنا</h3>
                <div className="flex space-x-4 space-x-reverse">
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
                  alt="خريطة موقع المقهى"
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
