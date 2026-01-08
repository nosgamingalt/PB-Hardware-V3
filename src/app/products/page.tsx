import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Cog, KeyRound, PaintBucket, Wrench } from "lucide-react";
import Image from "next/image";

const products = PlaceHolderImages.filter(p => p.id.startsWith('product-'));

const services = [
    {
      icon: <PaintBucket className="w-8 h-8 text-primary" />,
      title: 'Paint Matching & Mixing',
      description: 'Bring us a sample and we\'ll match the color perfectly. We offer a wide range of high-quality interior and exterior paints.',
    },
    {
      icon: <KeyRound className="w-8 h-8 text-primary" />,
      title: 'Key Cutting',
      description: 'Need a spare key for your home, office, or vehicle? We provide fast and accurate key duplication services.',
    },
    {
      icon: <Wrench className="w-8 h-8 text-primary" />,
      title: 'Pipe Threading & Cutting',
      description: 'We can cut and thread galvanized or black iron pipe to your exact specifications for your plumbing projects.',
    },
    {
      icon: <Cog className="w-8 h-8 text-primary" />,
      title: 'Screen & Window Repair',
      description: 'Don\'t let a torn screen or broken window pane bother you. We offer professional repair services to make them good as new.',
    },
];

export default function ProductsPage() {
    return (
        <>
            <section className="py-16 sm:py-20 bg-background">
                <div className="container text-center">
                    <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Products & Services</h1>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        We carry a wide range of products for all your home improvement and repair needs.
                    </p>
                </div>
            </section>

            <section id="products" className="py-16 sm:py-20 bg-muted/50">
                <div className="container">
                    <h2 className="text-3xl font-bold font-headline tracking-tight sm:text-4xl mb-12 text-center md:text-left">Our Product Categories</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map((product) => (
                        <Card key={product.id} className="overflow-hidden group transition-shadow hover:shadow-lg">
                            <div className="aspect-h-3 aspect-w-4 overflow-hidden">
                                <Image
                                    src={product.imageUrl}
                                    alt={product.description}
                                    width={400}
                                    height={300}
                                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                                    data-ai-hint={product.imageHint}
                                />
                            </div>
                            <CardHeader>
                            <CardTitle className="text-xl font-headline">{product.name}</CardTitle>
                            </CardHeader>
                        </Card>
                        ))}
                    </div>
                </div>
            </section>

            <section id="services" className="py-16 sm:py-20 bg-background">
                <div className="container">
                    <h2 className="text-3xl font-bold font-headline tracking-tight sm:text-4xl mb-12 text-center">Services We Offer</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {services.map((service) => (
                        <Card key={service.title} className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6 p-6">
                            <div className="bg-primary/10 p-4 rounded-full w-fit shrink-0">
                                {service.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold font-headline">{service.title}</h3>
                                <p className="mt-2 text-muted-foreground">{service.description}</p>
                            </div>
                        </Card>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
