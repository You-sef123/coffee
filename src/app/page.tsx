'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

const content = {
  en: {
    heroTitle: "Authentic Arabica Coffee, an Unforgettable Experience",
    heroSubtitle: "Where heritage meets modernity in every cup.",
    browseMenu: "Browse Menu",
    visitUs: "Visit Us Today",
    storyTitle: "Our Story: A Passion Told",
    storyText: 'At "Arabica Coffee", we don\'t just serve coffee, we tell a story rooted in the deep-seated traditions of Arabia. Our journey began with a passion for collecting the finest coffee beans and presenting them in a modern way that preserves their authenticity. Every cup is an invitation to taste the generosity of Arab hospitality.',
    discoverMore: "Discover More",
    fromMenuTitle: "From Our Menu",
    fromMenuSubtitle: "A selection of the most delicious drinks and desserts that we have prepared especially to satisfy your taste.",
    orderNow: "Order Now",
    featuredItems: [
      {
        id: '1',
        name: 'Traditional Arabic Coffee',
        description: 'A luxurious blend of the finest roasted coffee beans.',
        price: 'SAR 25',
        image: PlaceHolderImages.find(p => p.id === 'menu-arabic-coffee'),
      },
      {
        id: '2',
        name: 'Hazelnut Cappuccino',
        description: 'A creamy blend of espresso and milk with a rich hazelnut flavor.',
        price: 'SAR 22',
        image: PlaceHolderImages.find(p => p.id === 'menu-hot-coffee'),
      },
      {
        id: '3',
        name: 'Date Cake',
        description: 'A rich cake made with premium dates, with caramel sauce and walnuts.',
        price: 'SAR 30',
        image: PlaceHolderImages.find(p => p.id === 'menu-dessert'),
      },
    ]
  },
  ar: {
    heroTitle: "قهوة عربية أصيلة، تجربة لا تُنسى",
    heroSubtitle: "حيث يلتقي التراث بالحداثة في كل فنجان.",
    browseMenu: "تصفح القائمة",
    visitUs: "زرنا اليوم",
    storyTitle: "قصتنا: شغف يُروى",
    storyText: "في 'قهوة عربية'، نحن لا نقدم القهوة فقط، بل نروي قصة متجذرة في تقاليد الجزيرة العربية العريقة. رحلتنا بدأت بشغف جمع أجود حبوب البن وتقديمها بأسلوب عصري يحافظ على أصالتها. كل فنجان هو دعوة لتذوق كرم الضيافة العربية.",
    discoverMore: "اكتشف المزيد",
    fromMenuTitle: "من قائمتنا",
    fromMenuSubtitle: "مختارات من أشهى المشروبات والحلويات التي أعددناها خصيصاً لترضي ذائقتكم.",
    orderNow: "اطلب الآن",
    featuredItems: [
       {
        id: '1',
        name: 'قهوة عربية تقليدية',
        description: 'مزيج فاخر من أجود أنواع البن المحمص.',
        price: '25 ريال',
        image: PlaceHolderImages.find(p => p.id === 'menu-arabic-coffee'),
      },
      {
        id: '2',
        name: 'كابتشينو بالبندق',
        description: 'مزيج كريمي من الإسبريسو والحليب بنكهة البندق الغنية.',
        price: '22 ريال',
        image: PlaceHolderImages.find(p => p.id === 'menu-hot-coffee'),
      },
      {
        id: '3',
        name: 'كيكة التمر',
        description: 'كيكة غنية محضرة من أجود أنواع التمور، مع صلصة الكراميل والجوز.',
        price: '30 ريال',
        image: PlaceHolderImages.find(p => p.id === 'menu-dessert'),
      },
    ]
  }
};


export default function Home() {
  const { language } = useLanguage();
  const c = content[language];
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-cafe');
  const Arrow = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section 
        className="relative flex h-[80vh] w-full flex-col items-center justify-center bg-cover bg-center bg-no-repeat parallax"
        style={{backgroundImage: `url(${heroImage?.imageUrl})`}}
        data-ai-hint={heroImage?.imageHint}
        aria-label="Inside an elegant cafe with warm lighting"
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl font-headline text-primary-foreground drop-shadow-lg md:text-6xl lg:text-7xl">
            {c.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl font-body text-primary-foreground/90">
            {c.heroSubtitle}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="font-headline">
              <Link href="/menu">{c.browseMenu}</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="font-headline">
              <Link href="/contact">{c.visitUs}</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className={`grid gap-8 md:grid-cols-2 md:gap-12 items-center`}>
            <div className={`space-y-4 text-center ${language === 'ar' ? 'md:text-right' : 'md:text-left'}`}>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                {c.storyTitle}
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                {c.storyText}
              </p>
              <Button asChild variant="link" className="text-lg font-headline group">
                <Link href="/about">
                  {c.discoverMore}
                  <Arrow className={`${language === 'ar' ? 'mr-2' : 'ml-2'} h-5 w-5 transition-transform group-hover:${language === 'ar' ? '-translate-x-1' : 'translate-x-1'}`} />
                </Link>
              </Button>
            </div>
            <div className={`flex justify-center ${language === 'ar' ? 'md:order-first' : ''}`}>
              <Image
                src={PlaceHolderImages.find(p => p.id === 'about-story')?.imageUrl || '/placeholder.svg'}
                width={550}
                height={310}
                alt="Coffee making process"
                data-ai-hint={PlaceHolderImages.find(p => p.id === 'about-story')?.imageHint}
                className="rounded-xl object-cover shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{c.fromMenuTitle}</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                {c.fromMenuSubtitle}
              </p>
            </div>
          </div>
          <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
            {c.featuredItems.map((item) => (
              <Card key={item.id} className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-2 duration-300">
                <CardHeader className="p-0">
                  {item.image && (
                    <Image
                      src={item.image.imageUrl}
                      alt={item.name}
                      width={600}
                      height={400}
                      className="object-cover w-full h-48"
                      data-ai-hint={item.image.imageHint}
                    />
                  )}
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-xl font-headline">{item.name}</CardTitle>
                  <CardDescription className="mt-2">{item.description}</CardDescription>
                </CardContent>
                <CardFooter className="flex justify-between items-center p-6 pt-0">
                  <span className="text-lg font-bold text-primary">{item.price}</span>
                  <Button asChild variant="outline">
                    <Link href="/menu">{c.orderNow}</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
