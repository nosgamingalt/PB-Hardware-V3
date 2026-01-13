import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Cog, KeyRound, PaintBucket, Wrench, Package, Ruler, HardHat, Lightbulb } from "lucide-react";
import Image from "next/image";

const products = PlaceHolderImages.filter(p => p.id.startsWith('product-'));

const services = [
    { icon: PaintBucket, title: 'Paint Matching & Mixing', description: 'Bring us a sample and we\'ll match the color perfectly for interiors and exteriors.' },
    { icon: KeyRound, title: 'Key Cutting', description: 'Fast and accurate key duplication for your home, office, or vehicle.' },
    { icon: Wrench, title: 'Pipe Threading & Cutting', description: 'Custom-cut and threaded galvanized or black iron pipe to your exact specifications.' },
    { icon: Cog, title: 'Screen & Window Repair', description: 'Professional repair for torn screens and broken window panes.' },
    { icon: Package, title: 'Special Orders', description: 'Can\'t find what you need? We can special order thousands of items for you.' },
    { icon: Ruler, title: 'Project Advice', description: 'Free, friendly advice from our experienced team for your DIY projects.' },
    { icon: HardHat, title: 'Equipment Rental', description: 'Rent a wide range of tools and equipment for your next big project.' },
    { icon: Lightbulb, title: 'Lighting Showroom', description: 'Explore our showroom for the latest in energy-efficient and stylish lighting solutions.' },
];

export default function ProductsPage() {
    return (
        <div className="bg-background text-foreground">
            <section className="py-20 sm:py-32 bg-secondary">
                <div className="container text-center">
                    <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-6xl">Products & Services</h1>
                    <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
                        From basic supplies to specialized equipment, we have everything you need for home improvement and repairs, backed by expert services.
                    </p>
                </div>
            </section>

            <section id="products" className="py-20 sm:py-32">
                <div className="container">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold font-headline tracking-tight sm:text-5xl">Our Product Categories</h2>
                        <p className="mt-6 text-lg text-muted-foreground">A curated selection of high-quality products to ensure your project's success from start to finish.</p>
                    </div>
                    <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map((product) => (
                        <Card key={product.id} className="overflow-hidden group transition-all duration-300 bg-card border border-border/50 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2">
                            <div className="aspect-h-1 aspect-w-1 overflow-hidden">
                                <Image
                                    src={product.imageUrl}
                                    alt={product.description}
                                    width={400}
                                    height={400}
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

            <section id="services" className="py-20 sm:py-32 bg-secondary">
                <div className="container">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold font-headline tracking-tight sm:text-5xl">Services We Offer</h2>
                        <p className="mt-6 text-lg text-muted-foreground">Expert assistance and specialized services to help you complete any project with confidence.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mt-16">
                        {services.map((service, index) => (
                        <Card key={index} className="flex flex-col sm:flex-row items-start text-left gap-6 p-6 bg-card border-border/50">
                            <div className="bg-primary/10 p-4 rounded-xl w-fit shrink-0 text-primary">
                                <service.icon className="w-8 h-8" />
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
        </div>
    )
}
