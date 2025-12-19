import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowLeft } from 'lucide-react';

const featuredItems = [
  {
    id: '1',
    name: 'قهوة عربية تقليدية',
    description: 'مزيج فاخر من أجود أنواع البن المحمص بإتقان.',
    price: '٢٥ ريال',
    image: PlaceHolderImages.find(p => p.id === 'menu-arabic-coffee'),
  },
  {
    id: '2',
    name: 'كابتشينو بالبندق',
    description: 'مزيج كريمي من الإسبريسو والحليب مع نكهة البندق الغنية.',
    price: '٢٢ ريال',
    image: PlaceHolderImages.find(p => p.id === 'menu-hot-coffee'),
  },
  {
    id: '3',
    name: 'كيكة التمر',
    description: 'كيكة غنية بالتمر الفاخر مع صلصة الكراميل والجوز.',
    price: '٣٠ ريال',
    image: PlaceHolderImages.find(p => p.id === 'menu-dessert'),
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-cafe');

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section 
        className="relative flex h-[80vh] w-full flex-col items-center justify-center bg-cover bg-center bg-no-repeat parallax"
        style={{backgroundImage: `url(${heroImage?.imageUrl})`}}
        data-ai-hint={heroImage?.imageHint}
        aria-label="داخل مقهى أنيق مع إضاءة دافئة"
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl font-headline text-primary-foreground drop-shadow-lg md:text-6xl lg:text-7xl">
            قهوة عربية أصيلة، تجربة لا تُنسى
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl font-body text-primary-foreground/90">
            حيث يلتقي التراث بالحداثة في كل فنجان.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="font-headline">
              <Link href="/menu">تصفح القائمة</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="font-headline">
              <Link href="/contact">زرنا اليوم</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 md:gap-12 items-center">
            <div className="space-y-4 text-center md:text-right">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                قصتنا: شغف يروى
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                في "قهوة العربي"، نحن لا نقدم القهوة فقط، بل نروي حكاية تمتد جذورها في عمق التقاليد العربية العريقة. بدأت رحلتنا من شغف بجمع أجود حبات البن وتقديمها بطريقة عصرية تحافظ على أصالتها. كل فنجان هو دعوة لتذوق كرم الضيافة العربية.
              </p>
              <Button asChild variant="link" className="text-lg font-headline group">
                <Link href="/about">
                  اكتشف المزيد
                  <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
                </Link>
              </Button>
            </div>
            <div className="flex justify-center">
              <Image
                src={PlaceHolderImages.find(p => p.id === 'about-story')?.imageUrl || '/placeholder.svg'}
                width={550}
                height={310}
                alt="عملية صنع القهوة"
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
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">من قائمة طعامنا</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                نخبة من أشهى المشروبات والحلويات التي أعددناها خصيصاً لترضي ذائقتكم.
              </p>
            </div>
          </div>
          <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
            {featuredItems.map((item) => (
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
                    <Link href="/menu">اطلب الآن</Link>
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
