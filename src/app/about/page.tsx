'use client';
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Award, Coffee, Heart } from "lucide-react";
import { useLanguage } from "@/context/language-context";

const content = {
  en: {
    title: "About Arabica Coffee",
    subtitle: "A journey of passion, tradition, and quality in every cup.",
    storyTitle: "Our Story: Roots and Authenticity",
    storyP1: '"Arabica Coffee" was born from a simple dream: to revive the authentic rituals of Arabic coffee and present them to the world with a modern vision. Our journey began by searching for the finest coffee beans from the best farms around the world, and learning the secrets of the perfect roast that highlights the unique flavors of each bean.',
    storyP2: "We believe that coffee is not just a drink, but a cultural experience that brings people together. In our cafe, every corner is designed to provide a warm and welcoming atmosphere, reflecting the Arab hospitality we are proud of.",
    valuesTitle: "Our Core Values",
    valuesSubtitle: "What we believe in and strive for every day.",
    qualityTitle: "Quality First",
    qualityText: "We are committed to selecting the best ingredients, from the coffee bean to the last drop of milk, to ensure an unparalleled experience.",
    passionTitle: "Passion for Coffee",
    passionText: "Coffee is our passion. Our team of expert baristas dedicate their time to preparing the perfect cup every time.",
    hospitalityTitle: "Arab Hospitality",
    hospitalityText: "We welcome you with open hearts and a welcoming atmosphere, just as our ancient traditions of hospitality dictate.",
    invitationTitle: "An Invitation to a Unique Experience",
    invitationP1: 'We invite you to visit us and experience "Arabica Coffee" for yourself. Whether you are looking for a quiet place to work, a friendly meeting with friends, or just to enjoy a cup of coffee that sets the mood, our doors are always open to you.',
    invitationP2: "Welcome to your second home."
  },
  ar: {
    title: "عن قهوة عربية",
    subtitle: "رحلة من الشغف، التقاليد، والجودة في كل فنجان.",
    storyTitle: "قصتنا: جذور وأصالة",
    storyP1: "ولدت 'قهوة عربية' من حلم بسيط: إحياء الطقوس الأصيلة للقهوة العربية وتقديمها للعالم برؤية عصرية. بدأت رحلتنا بالبحث عن أجود حبوب البن من أفضل المزارع حول العالم، وتعلم أسرار التحميص المثالي الذي يبرز النكهات الفريدة لكل حبة.",
    storyP2: "نؤمن بأن القهوة ليست مجرد مشروب، بل هي تجربة ثقافية تجمع الناس. في مقهانا، كل زاوية مصممة لتوفير جو دافئ ومرحب، يعكس الضيافة العربية التي نفخر بها.",
    valuesTitle: "قيمنا الأساسية",
    valuesSubtitle: "ما نؤمن به ونسعى لتحقيقه كل يوم.",
    qualityTitle: "الجودة أولاً",
    qualityText: "نلتزم باختيار أفضل المكونات، من حبة البن إلى آخر قطرة حليب، لنضمن تجربة لا مثيل لها.",
    passionTitle: "شغف بالقهوة",
s   passionText: "القهوة هي شغفنا. فريقنا من الباريستا الخبراء يكرسون وقتهم لإعداد الكوب المثالي في كل مرة.",
    hospitalityTitle: "الضيافة العربية",
    hospitalityText: "نستقبلكم بقلوب مفتوحة وأجواء ترحيبية، تماماً كما تملي علينا تقاليدنا العريقة في حسن الضيافة.",
    invitationTitle: "دعوة لتجربة فريدة",
    invitationP1: "ندعوكم لزيارتنا وتجربة 'قهوة عربية' بأنفسكم. سواء كنتم تبحثون عن مكان هادئ للعمل، أو لقاء ودي مع الأصدقاء، أو لمجرد الاستمtacلم بتناول فنجان من القهوة يعدل المزاج، فأبوابنا مفتوحة لكم دائماً.",
    invitationP2: "أهلاً بكم في بيتكم الثاني."
  }
}

export default function AboutPage() {
  const { language } = useLanguage();
  const c = content[language];
  const storyImage = PlaceHolderImages.find(p => p.id === 'about-story');
  const hospitalityImage = PlaceHolderImages.find(p => p.id === 'about-hospitality');

  return (
    <div className="bg-background">
      <header className="py-16 md:py-24 text-center bg-secondary">
        <div className="container">
          <h1 className="text-4xl md:text-6xl font-headline text-primary">
            {c.title}
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
            {c.subtitle}
          </p>
        </div>
      </header>

      <section className="py-16 md:py-24">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div className={`space-y-6 ${language === 'ar' ? 'md:order-last' : ''}`}>
            <h2 className="text-3xl md:text-4xl font-headline text-primary">{c.storyTitle}</h2>
            <p className="text-lg text-foreground/80 leading-relaxed">
              {c.storyP1}
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              {c.storyP2}
            </p>
          </div>
          {storyImage && (
            <div className="">
              <Image
                src={storyImage.imageUrl}
                alt="Barista making coffee with love"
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
            <h2 className="text-3xl md:text-4xl font-headline text-primary">{c.valuesTitle}</h2>
            <p className="mt-2 text-lg text-muted-foreground">{c.valuesSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <Award className="mx-auto h-12 w-12 text-primary mb-4"/>
              <h3 className="text-2xl font-headline mb-2">{c.qualityTitle}</h3>
              <p className="text-foreground/70">
                {c.qualityText}
              </p>
            </div>
            <div className="p-6">
              <Coffee className="mx-auto h-12 w-12 text-primary mb-4"/>
              <h3 className="text-2xl font-headline mb-2">{c.passionTitle}</h3>
              <p className="text-foreground/70">
                {c.passionText}
              </p>
            </div>
            <div className="p-6">
              <Heart className="mx-auto h-12 w-12 text-primary mb-4"/>
              <h3 className="text-2xl font-headline mb-2">{c.hospitalityTitle}</h3>
              <p className="text-foreground/70">
                {c.hospitalityText}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          {hospitalityImage && (
             <div className={`${language === 'ar' ? 'md:order-last' : ''}`}>
              <Image
                src={hospitalityImage.imageUrl}
                alt="Serving traditional Arabic coffee"
                width={550}
                height={550}
                className="rounded-xl shadow-lg object-cover aspect-square"
                data-ai-hint={hospitalityImage.imageHint}
              />
            </div>
          )}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-headline text-primary">{c.invitationTitle}</h2>
            <p className="text-lg text-foreground/80 leading-relaxed">
              {c.invitationP1}
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              {c.invitationP2}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
