import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Award, Coffee, Heart } from "lucide-react";

export default function AboutPage() {
  const storyImage = PlaceHolderImages.find(p => p.id === 'about-story');
  const hospitalityImage = PlaceHolderImages.find(p => p.id === 'about-hospitality');

  return (
    <div className="bg-background">
      <header className="py-16 md:py-24 text-center bg-secondary">
        <div className="container">
          <h1 className="text-4xl md:text-6xl font-headline text-primary">
            عن قهوة العربي
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
            رحلة من الشغف والتقاليد والجودة في كل فنجان.
          </p>
        </div>
      </header>

      <section className="py-16 md:py-24">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 space-y-6">
            <h2 className="text-3xl md:text-4xl font-headline text-primary">قصتنا: جذور وأصالة</h2>
            <p className="text-lg text-foreground/80 leading-relaxed">
              وُلدت "قهوة العربي" من حلم بسيط: إعادة إحياء طقوس القهوة العربية الأصيلة وتقديمها للعالم برؤية عصرية. بدأت رحلتنا في البحث عن أجود أنواع البن من أفضل المزارع حول العالم، وتعلم أسرار التحميص المثالي الذي يبرز النكهات الفريدة لكل حبة.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              نحن نؤمن بأن القهوة ليست مجرد مشروب، بل هي تجربة ثقافية تجمع الناس. في مقهانا، كل ركن مصمم ليوفر أجواء دافئة ومرحبة، تعكس كرم الضيافة العربية التي نفخر بها.
            </p>
          </div>
          {storyImage && (
            <div className="order-1 md:order-2">
              <Image
                src={storyImage.imageUrl}
                alt="باريستا يعد القهوة بحب"
                width={550}
                height={550}
                className="rounded-xl shadow-lg object-cover aspect-square"
                data-ai-hint={storyImage.imageHint}
              />
            </div>
          )}
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline text-primary">قيمنا الأساسية</h2>
            <p className="mt-2 text-lg text-muted-foreground">ما نؤمن به ونسعى لتحقيقه كل يوم.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <Award className="mx-auto h-12 w-12 text-primary mb-4"/>
              <h3 className="text-2xl font-headline mb-2">الجودة أولاً</h3>
              <p className="text-foreground/70">
                نلتزم باختيار أفضل المكونات، من حبة البن إلى آخر قطرة حليب، لنضمن لكم تجربة لا تضاهى.
              </p>
            </div>
            <div className="p-6">
              <Coffee className="mx-auto h-12 w-12 text-primary mb-4"/>
              <h3 className="text-2xl font-headline mb-2">شغف بالقهوة</h3>
              <p className="text-foreground/70">
                القهوة هي شغفنا. فريقنا من خبراء صناعة القهوة يكرسون وقتهم لإعداد فنجان مثالي في كل مرة.
              </p>
            </div>
            <div className="p-6">
              <Heart className="mx-auto h-12 w-12 text-primary mb-4"/>
              <h3 className="text-2xl font-headline mb-2">الضيافة العربية</h3>
              <p className="text-foreground/70">
                نستقبلكم بقلوب مفتوحة وأجواء ترحيبية، تماماً كما تقتضي تقاليدنا العريقة في كرم الضيافة.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          {hospitalityImage && (
             <div>
              <Image
                src={hospitalityImage.imageUrl}
                alt="تقديم القهوة العربية التقليدية"
                width={550}
                height={550}
                className="rounded-xl shadow-lg object-cover aspect-square"
                data-ai-hint={hospitalityImage.imageHint}
              />
            </div>
          )}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-headline text-primary">دعوة لتجربة فريدة</h2>
            <p className="text-lg text-foreground/80 leading-relaxed">
              ندعوكم لزيارتنا وتجربة "قهوة العربي" بأنفسكم. سواء كنتم تبحثون عن مكان هادئ للعمل، أو لقاء ودي مع الأصدقاء، أو مجرد الاستمتاع بفنجان قهوة يعد بمزاج، فإن أبوابنا مفتوحة لكم دائمًا.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              أهلاً وسهلاً بكم في بيتكم الثاني.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
