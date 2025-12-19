import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";

const menuData = {
  hot: [
    { name: 'إسبريسو', description: 'جرعة مركزة من القهوة النقية.', price: '12 ريال', imageId: 'menu-hot-coffee' },
    { name: 'كابتشينو', description: 'إسبريسو مع حليب مبخر ورغوة غنية.', price: '18 ريال', imageId: 'menu-hot-coffee' },
    { name: 'لاتيه', description: 'إسبريسو مع كمية وافرة من الحليب المبخر.', price: '18 ريال', imageId: 'menu-hot-coffee' },
    { name: 'أمريكانو', description: 'إسبريسو مخفف بالماء الساخن.', price: '15 ريال', imageId: 'menu-hot-coffee' },
  ],
  cold: [
    { name: 'آيس لاتيه', description: 'إسبريسو وحليب بارد مع مكعبات الثلج.', price: '20 ريال', imageId: 'menu-cold-coffee' },
    { name: 'سبانش لاتيه بارد', description: 'مزيج حلو وكريمي من الإسبريسو والحليب المكثف.', price: '24 ريال', imageId: 'menu-cold-coffee' },
    { name: 'كولد برو', description: 'قهوة منقوعة ببطء في الماء البارد لنكهة ناعمة.', price: '22 ريال', imageId: 'menu-cold-coffee' },
    { name: 'موكا فرابيه', description: 'مزيج مثلج من القهوة والشوكولاتة والحليب.', price: '26 ريال', imageId: 'menu-cold-coffee' },
  ],
  arabic: [
    { name: 'دلة قهوة عربية', description: 'قهوة عربية تقليدية تقدم في دلة تكفي عدة أشخاص.', price: '45 ريال', imageId: 'menu-arabic-coffee' },
    { name: 'فنجان قهوة عربية', description: 'فنجان من القهوة العربية الأصيلة مع حبات التمر.', price: '10 ريال', imageId: 'menu-arabic-coffee' },
    { name: 'قهوة سعودية بالهيل', description: 'قهوة شقراء بنكهة الهيل والزعفران.', price: '50 ريال (دلة)', imageId: 'menu-arabic-coffee' },
  ],
  desserts: [
    { name: 'كيكة التمر', description: 'كيكة غنية بالتمر مع صلصة الكراميل الدافئة.', price: '28 ريال', imageId: 'menu-dessert' },
    { name: 'تشيز كيك بالبستاشيو', description: 'طبقة كريمية من الجبن مع قاعدة بسكويت ونكهة الفستق.', price: '32 ريال', imageId: 'menu-dessert' },
    { name: 'حنيني', description: 'حلوى شعبية من التمر والدقيق البر مع لمسة عصرية.', price: '25 ريال', imageId: 'menu-dessert' },
    { name: 'بقلاوة تركية', description: 'طبقات رقيقة من العجين محشوة بالمكسرات ومشبعة بالقطر.', price: '20 ريال', imageId: 'menu-dessert' },
  ],
};

const MenuCard = ({ item }: { item: { name: string, description: string, price: string, imageId: string } }) => {
  const image = PlaceHolderImages.find(p => p.id === item.imageId);
  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl">
      {image && (
        <CardHeader className="p-0">
          <Image
            src={image.imageUrl}
            alt={item.name}
            width={400}
            height={300}
            className="object-cover w-full h-48"
            data-ai-hint={image.imageHint}
          />
        </CardHeader>
      )}
      <CardContent className="p-6 flex-grow">
        <CardTitle className="font-headline text-xl">{item.name}</CardTitle>
        <CardDescription className="mt-2 text-base">{item.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <span className="text-lg font-bold text-primary w-full">{item.price}</span>
      </CardFooter>
    </Card>
  );
};


export default function MenuPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-headline text-primary">
            قائمة طعامنا
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
            استكشف مجموعتنا المختارة من القهوة والحلويات المصنوعة بحب وشغف.
          </p>
        </div>

        <Tabs defaultValue="hot" className="w-full" dir="rtl">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
            <TabsTrigger value="hot" className="py-3 text-lg font-headline">القهوة الساخنة</TabsTrigger>
            <TabsTrigger value="cold" className="py-3 text-lg font-headline">القهوة الباردة</TabsTrigger>
            <TabsTrigger value="arabic" className="py-3 text-lg font-headline">القهوة العربية</TabsTrigger>
            <TabsTrigger value="desserts" className="py-3 text-lg font-headline">الحلويات</TabsTrigger>
          </TabsList>
          
          <TabsContent value="hot" className="mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {menuData.hot.map((item, index) => <MenuCard key={index} item={item} />)}
            </div>
          </TabsContent>
          <TabsContent value="cold" className="mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {menuData.cold.map((item, index) => <MenuCard key={index} item={item} />)}
            </div>
          </TabsContent>
          <TabsContent value="arabic" className="mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {menuData.arabic.map((item, index) => <MenuCard key={index} item={item} />)}
            </div>
          </TabsContent>
          <TabsContent value="desserts" className="mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {menuData.desserts.map((item, index) => <MenuCard key={index} item={item} />)}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
