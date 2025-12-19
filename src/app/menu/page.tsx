import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";

const menuData = {
  hot: [
    { name: 'Espresso', description: 'A concentrated shot of pure coffee.', price: 'SAR 12', imageId: 'menu-hot-coffee' },
    { name: 'Cappuccino', description: 'Espresso with steamed milk and rich foam.', price: 'SAR 18', imageId: 'menu-hot-coffee' },
    { name: 'Latte', description: 'Espresso with a generous amount of steamed milk.', price: 'SAR 18', imageId: 'menu-hot-coffee' },
    { name: 'Americano', description: 'Espresso diluted with hot water.', price: 'SAR 15', imageId: 'menu-hot-coffee' },
  ],
  cold: [
    { name: 'Iced Latte', description: 'Espresso and cold milk with ice cubes.', price: 'SAR 20', imageId: 'menu-cold-coffee' },
    { name: 'Iced Spanish Latte', description: 'A sweet and creamy mixture of espresso and condensed milk.', price: 'SAR 24', imageId: 'menu-cold-coffee' },
    { name: 'Cold Brew', description: 'Coffee slowly steeped in cold water for a smooth flavor.', price: 'SAR 22', imageId: 'menu-cold-coffee' },
    { name: 'Mocha Frappe', description: 'An iced blend of coffee, chocolate, and milk.', price: 'SAR 26', imageId: 'menu-cold-coffee' },
  ],
  arabic: [
    { name: 'Arabic Coffee Dallah', description: 'Traditional Arabic coffee served in a Dallah for several people.', price: 'SAR 45', imageId: 'menu-arabic-coffee' },
    { name: 'Arabic Coffee Finjan', description: 'A cup of authentic Arabic coffee with dates.', price: 'SAR 10', imageId: 'menu-arabic-coffee' },
    { name: 'Saudi Coffee with Cardamom', description: 'Blonde coffee with cardamom and saffron flavor.', price: 'SAR 50 (Dallah)', imageId: 'menu-arabic-coffee' },
  ],
  desserts: [
    { name: 'Date Cake', description: 'A rich cake with dates and warm caramel sauce.', price: 'SAR 28', imageId: 'menu-dessert' },
    { name: 'Pistachio Cheesecake', description: 'A creamy cheese layer with a biscuit base and pistachio flavor.', price: 'SAR 32', imageId: 'menu-dessert' },
    { name: 'Haneeni', description: 'A popular dessert of dates and brown flour with a modern twist.', price: 'SAR 25', imageId: 'menu-dessert' },
    { name: 'Turkish Baklava', description: 'Thin layers of dough stuffed with nuts and saturated with syrup.', price: 'SAR 20', imageId: 'menu-dessert' },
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
            Our Menu
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
            Explore our selection of coffee and desserts made with love and passion.
          </p>
        </div>

        <Tabs defaultValue="hot" className="w-full" dir="rtl">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
            <TabsTrigger value="hot" className="py-3 text-lg font-headline">Hot Coffee</TabsTrigger>
            <TabsTrigger value="cold" className="py-3 text-lg font-headline">Cold Coffee</TabsTrigger>
            <TabsTrigger value="arabic" className="py-3 text-lg font-headline">Arabic Coffee</TabsTrigger>
            <TabsTrigger value="desserts" className="py-3 text-lg font-headline">Desserts</TabsTrigger>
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
