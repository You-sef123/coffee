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
            About Arabica Coffee
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
            A journey of passion, tradition, and quality in every cup.
          </p>
        </div>
      </header>

      <section className="py-16 md:py-24">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 space-y-6">
            <h2 className="text-3xl md:text-4xl font-headline text-primary">Our Story: Roots and Authenticity</h2>
            <p className="text-lg text-foreground/80 leading-relaxed">
              "Arabica Coffee" was born from a simple dream: to revive the authentic rituals of Arabic coffee and present them to the world with a modern vision. Our journey began by searching for the finest coffee beans from the best farms around the world, and learning the secrets of the perfect roast that highlights the unique flavors of each bean.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              We believe that coffee is not just a drink, but a cultural experience that brings people together. In our cafe, every corner is designed to provide a warm and welcoming atmosphere, reflecting the Arab hospitality we are proud of.
            </p>
          </div>
          {storyImage && (
            <div className="order-1 md:order-2">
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
            <h2 className="text-3xl md:text-4xl font-headline text-primary">Our Core Values</h2>
            <p className="mt-2 text-lg text-muted-foreground">What we believe in and strive for every day.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <Award className="mx-auto h-12 w-12 text-primary mb-4"/>
              <h3 className="text-2xl font-headline mb-2">Quality First</h3>
              <p className="text-foreground/70">
                We are committed to selecting the best ingredients, from the coffee bean to the last drop of milk, to ensure an unparalleled experience.
              </p>
            </div>
            <div className="p-6">
              <Coffee className="mx-auto h-12 w-12 text-primary mb-4"/>
              <h3 className="text-2xl font-headline mb-2">Passion for Coffee</h3>
              <p className="text-foreground/70">
                Coffee is our passion. Our team of expert baristas dedicate their time to preparing the perfect cup every time.
              </p>
            </div>
            <div className="p-6">
              <Heart className="mx-auto h-12 w-12 text-primary mb-4"/>
              <h3 className="text-2xl font-headline mb-2">Arab Hospitality</h3>
              <p className="text-foreground/70">
                We welcome you with open hearts and a welcoming atmosphere, just as our ancient traditions of hospitality dictate.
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
                alt="Serving traditional Arabic coffee"
                width={550}
                height={550}
                className="rounded-xl shadow-lg object-cover aspect-square"
                data-ai-hint={hospitalityImage.imageHint}
              />
            </div>
          )}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-headline text-primary">An Invitation to a Unique Experience</h2>
            <p className="text-lg text-foreground/80 leading-relaxed">
              We invite you to visit us and experience "Arabica Coffee" for yourself. Whether you are looking for a quiet place to work, a friendly meeting with friends, or just to enjoy a cup of coffee that sets the mood, our doors are always open to you.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Welcome to your second home.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
