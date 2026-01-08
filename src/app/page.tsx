import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, CheckCircle, Cog, KeyRound, PaintBucket, Wrench, Package, Ruler } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const services = [
  {
    icon: <PaintBucket className="w-12 h-12 text-primary" />,
    title: 'Paint Mixing',
    description: 'Custom paint colors mixed while you wait. Perfect matching for your projects.',
  },
  {
    icon: <KeyRound className="w-12 h-12 text-primary" />,
    title: 'Key Cutting',
    description: 'Fast and accurate key duplication for your home, office, or padlock.',
  },
  {
    icon: <Cog className="w-12 h-12 text-primary" />,
    title: 'Tool Sharpening',
    description: 'Bring in your dull blades and we will sharpen them to perfection.',
  },
    {
    icon: <Wrench className="w-12 h-12 text-primary" />,
    title: 'Pipe Threading',
    description: 'Custom-cut and threaded pipes for your plumbing needs, done in-store.',
  },
  {
    icon: <Package className="w-12 h-12 text-primary" />,
    title: 'Special Orders',
    description: 'Can\'t find what you need? We can special order thousands of items for you.',
  },
  {
    icon: <Ruler className="w-12 h-12 text-primary" />,
    title: 'Project Advice',
    description: 'Free, friendly advice from our experienced team for your DIY projects.',
  },
];

const featuredProducts = PlaceHolderImages.filter(p => p.id.startsWith('product-')).slice(0, 4);
const heroImage = PlaceHolderImages.find(p => p.id === 'home-hero');

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-4xl px-4">
          <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight">
            Your Community's Hardware Hub
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
            P&B Hardware is your one-stop shop for tools, supplies, and expert advice in Cadott, Wisconsin.
          </p>
          <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/products">
              Explore Products <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 sm:py-24 bg-background">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold font-headline tracking-tight sm:text-4xl">Our Services</h2>
            <p className="mt-4 text-lg text-muted-foreground">More than just a store. We're here to help.</p>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {services.map((service) => (
              <div key={service.title} className="flex flex-col items-center">
                  <div className="flex items-center justify-center w-24 h-24 bg-muted rounded-2xl mb-4 transition-all duration-300 hover:bg-primary/10 hover:shadow-md hover:-translate-y-1">
                    {service.icon}
                  </div>
                  <h3 className="text-md font-bold font-headline">{service.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="products" className="py-16 sm:py-24 bg-muted/50">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold font-headline tracking-tight sm:text-4xl">Featured Products</h2>
            <p className="mt-4 text-lg text-muted-foreground">Quality brands and a wide selection for any project.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden group">
                <div className="aspect-w-4 aspect-h-3 overflow-hidden">
                  <Image
                    src={product.imageUrl}
                    alt={product.description}
                    width={400}
                    height={300}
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
           <div className="text-center mt-12">
            <Button asChild variant="outline">
                <Link href="/products">
                See All Products & Services
                </Link>
            </Button>
           </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold font-headline tracking-tight sm:text-4xl">Why Choose P&B Hardware?</h2>
          </div>
          <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
            <div className="flex items-start gap-4">
              <CheckCircle className="h-8 w-8 text-accent shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-bold font-headline">Local & Family-Owned</h3>
                <p className="mt-1 text-muted-foreground">We're your neighbors, committed to serving the Cadott community with a personal touch.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="h-8 w-8 text-accent shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-bold font-headline">Expert Advice</h3>
                <p className="mt-1 text-muted-foreground">With years of experience, our knowledgeable staff can help you find the right solution for your project.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="h-8 w-8 text-accent shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-bold font-headline">Quality Products</h3>
                <p className="mt-1 text-muted-foreground">We stock reliable, high-quality brands that you can trust to get the job done right.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="h-8 w-8 text-accent shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-bold font-headline">Community Focused</h3>
                <p className="mt-1 text-muted-foreground">We believe in supporting our local community because we live here too.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
