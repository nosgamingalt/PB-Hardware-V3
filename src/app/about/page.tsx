import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Users, Heart } from 'lucide-react';

const aboutImage = PlaceHolderImages.find(p => p.id === 'about-storefront');

export default function AboutPage() {
    return (
        <div className="bg-background text-foreground">
            <section className="py-20 sm:py-32 bg-secondary">
                <div className="container text-center">
                    <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-6xl">About P&B Hardware</h1>
                    <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
                        Your friendly neighborhood hardware store, rooted in community and committed to quality since 1985.
                    </p>
                </div>
            </section>

            <section className="py-20 sm:py-32">
                <div className="container">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="prose prose-lg max-w-none text-foreground/90 prose-h2:font-headline prose-h2:text-4xl prose-h2:font-bold prose-p:text-muted-foreground prose-h2:mb-6">
                            <h2>Our Story</h2>
                            <p>
                                Founded in 1985, P&B Hardware has been a cornerstone of the Cadott community for decades. What started as a small family-run shop has grown into a full-service hardware store, but our core values have remained the same: provide our neighbors with quality products, helpful advice, and a friendly face.
                            </p>
                            <p>
                                We believe that a local hardware store is more than just a place to buy nuts and bolts. It's a community hub where problems are solved, projects are born, and neighbors help neighbors. We're proud to be that place for Cadott, Wisconsin.
                            </p>
                        </div>
                        <div>
                            {aboutImage && (
                                <Card className="overflow-hidden border-border/50 rounded-2xl">
                                <Image
                                    src={aboutImage.imageUrl}
                                    alt={aboutImage.description}
                                    width={600}
                                    height={400}
                                    className="object-cover w-full h-auto"
                                    data-ai-hint={aboutImage.imageHint}
                                />
                                </Card>
                            )}
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="py-20 sm:py-32 bg-secondary">
                <div className="container">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold font-headline tracking-tight sm:text-5xl mb-12">Our Core Values</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-5xl mx-auto">
                         {[
                            { icon: Trophy, title: 'Quality', description: 'We stand behind every product we sell, choosing brands known for durability and performance.' },
                            { icon: Users, title: 'Service', description: 'Our team isn\'t just here to sell; they\'re here to help. Expert advice is always free.' },
                            { icon: Heart, title: 'Community', description: 'We\'re proud to be part of Cadott. We\'re committed to supporting and growing with our community.' }
                        ].map((value, i) => (
                            <Card key={i} className="bg-card p-2 border-border/50">
                                <CardContent className="p-8">
                                    <div className="flex items-center justify-center w-16 h-16 bg-background rounded-2xl mb-6 mx-auto text-primary">
                                        <value.icon className="h-8 w-8" />
                                    </div>
                                    <h3 className="text-2xl font-bold font-headline">{value.title}</h3>
                                    <p className="mt-4 text-muted-foreground">{value.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

             <section className="py-20 sm:py-32">
                <div className="container">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                         <div className="prose prose-lg max-w-none text-foreground/90 prose-h2:font-headline prose-h2:text-4xl prose-h2:font-bold prose-p:text-muted-foreground prose-h2:mb-6 md:order-2">
                            <h2>Our Mission</h2>
                            <p>
                                Our mission is to empower our customers to build, repair, and improve their homes and community by providing a comprehensive selection of quality products, expert knowledge, and outstanding personal service. We strive to be more than just a store, but a reliable partner for every project.
                            </p>
                        </div>
                        <div className="md:order-1">
                            {aboutImage && (
                                <Card className="overflow-hidden border-border/50 rounded-2xl">
                                <Image
                                    src="https://picsum.photos/seed/mission/600/400"
                                    alt="A person working on a DIY project"
                                    width={600}
                                    height={400}
                                    className="object-cover w-full h-auto"
                                    data-ai-hint="DIY project"
                                />
                                </Card>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
