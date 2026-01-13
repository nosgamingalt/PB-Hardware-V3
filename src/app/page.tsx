import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, CheckCircle, Cog, KeyRound, PaintBucket, Wrench, Package, Ruler, HardHat, Lightbulb } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const services = [
  { icon: PaintBucket, title: 'Paint Mixing' },
  { icon: KeyRound, title: 'Key Cutting' },
  { icon: Cog, title: 'Tool Sharpening' },
  { icon: Wrench, title: 'Pipe Threading' },
  { icon: Package, title: 'Special Orders' },
  { icon: Ruler, title: 'Project Advice' },
  { icon: HardHat, title: 'Equipment Rental' },
  { icon: Lightbulb, title: 'Lighting Showroom' },
];

const featuredProducts = PlaceHolderImages.filter(p => p.id.startsWith('product-')).slice(0, 4);
const heroImage = PlaceHolderImages.find(p => p.id === 'home-hero');

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center text-center text-white overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover scale-105"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
        <div className="relative z-10 max-w-4xl px-4 flex flex-col items-center">
          <h1 className="text-4xl md:text-7xl font-bold font-headline tracking-tight">
            Your Community's Hardware Hub
          </h1>
          <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto text-foreground/80">
            P&B Hardware is your one-stop shop for tools, supplies, and expert advice in Cadott, Wisconsin.
          </p>
          <Button asChild size="lg" className="mt-8 group">
            <Link href="/products">
              Explore Products <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 sm:py-32 bg-background">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold font-headline tracking-tight sm:text-5xl">Our Services</h2>
            <p className="mt-6 text-lg text-muted-foreground">More than just a store. We are your partners in every project, big or small, with services designed to make your life easier.</p>
          </div>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {services.map((service, index) => (
              <div key={index} className="group relative flex flex-col items-center justify-center text-center p-6 bg-card rounded-2xl border border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-card opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex items-center justify-center w-16 h-16 bg-secondary rounded-2xl mb-6 text-primary transition-all duration-300 group-hover:scale-110 group-hover:text-accent-foreground group-hover:bg-primary">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold font-headline">{service.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="products" className="py-20 sm:py-32 bg-secondary">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold font-headline tracking-tight sm:text-5xl">Featured Products</h2>
            <p className="mt-6 text-lg text-muted-foreground">We stock reliable, high-quality brands that you can trust to get the job done right.</p>
          </div>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden group border border-border/50 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2">
                <div className="aspect-w-1 aspect-h-1 overflow-hidden">
                  <Image
                    src={product.imageUrl}
                    alt={product.description}
                    width={400}
                    height={400}
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    data-ai-hint={product.imageHint}
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg font-headline">
                    {product.name}
                  </CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
           <div className="text-center mt-16">
            <Button asChild size="lg" variant="outline">
                <Link href="/products">
                  See All Products
                </Link>
            </Button>
           </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 sm:py-32 bg-background">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold font-headline tracking-tight sm:text-5xl">Why P&B Hardware?</h2>
          </div>
          <div className="mt-16 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {[
              { title: "Local & Family-Owned", description: "We're your neighbors, committed to serving the Cadott community with a personal touch." },
              { title: "Expert Advice", description: "With years of experience, our knowledgeable staff can help you find the right solution." },
              { title: "Quality Products", description: "We stock reliable, high-quality brands that you can trust to get the job done right." },
              { title: "Community Focused", description: "We believe in supporting our local community because we live here too." }
            ].map((feature, i) => (
              <div key={i} className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold font-headline">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
