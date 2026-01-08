import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Users, Heart } from 'lucide-react';

const aboutImage = PlaceHolderImages.find(p => p.id === 'about-storefront');

export default function AboutPage() {
    return (
        <>
            <section className="py-16 sm:py-20 bg-background">
                <div className="container text-center">
                    <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">About P&B Hardware</h1>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        Your friendly neighborhood hardware store, rooted in community.
                    </p>
                </div>
            </section>

            <section className="py-16 sm:py-20">
                <div className="container">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="prose prose-lg max-w-none text-foreground/90">
                            <h2 className="font-headline text-3xl font-bold mb-4">Our Story</h2>
                            <p>
                                Founded in 1985, P&B Hardware has been a cornerstone of the Cadott community for decades. What started as a small family-run shop has grown into a full-service hardware store, but our core values have remained the same: provide our neighbors with quality products, helpful advice, and a friendly face.
                            </p>
                            <p>
                                We believe that a local hardware store is more than just a place to buy nuts and bolts. It's a community hub where problems are solved, projects are born, and neighbors help neighbors. We're proud to be that place for Cadott, Wisconsin.
                            </p>
                            <h2 className="font-headline text-3xl font-bold mt-8 mb-4">Our Mission</h2>
                            <p>
                                Our mission is to empower our customers to build, repair, and improve their homes and community by providing a comprehensive selection of quality products, expert knowledge, and outstanding personal service.
                            </p>
                        </div>
                        <div>
                            {aboutImage && (
                                <Card className="overflow-hidden">
                                <Image
                                    src={aboutImage.imageUrl}
                                    alt={aboutImage.description}
                                    width={600}
                                    height={400}
                                    className="object-cover w-full h-auto rounded-lg shadow-lg"
                                    data-ai-hint={aboutImage.imageHint}
                                />
                                </Card>
                            )}
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="py-16 sm:py-20 bg-muted/50">
                <div className="container">
                    <h2 className="text-3xl font-bold font-headline tracking-tight sm:text-4xl mb-12 text-center">What We Stand For</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-5xl mx-auto">
                        <Card>
                            <CardContent className="p-8">
                                <Trophy className="h-12 w-12 text-primary mx-auto mb-4" />
                                <h3 className="text-xl font-bold font-headline">Quality</h3>
                                <p className="mt-2 text-muted-foreground">We stand behind every product we sell. We choose brands known for durability and performance.</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="p-8">
                                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                                <h3 className="text-xl font-bold font-headline">Service</h3>
                                <p className="mt-2 text-muted-foreground">Our team isn't just here to sell, they're here to help. Expert advice is always free.</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="p-8">
                                <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
                                <h3 className="text-xl font-bold font-headline">Community</h3>
                                <p className="mt-2 text-muted-foreground">We're proud to be part of Cadott. We're committed to supporting and growing with our community.</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
        </>
    )
}
