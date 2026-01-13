import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="bg-background text-foreground">
            <section className="py-20 sm:py-32 bg-secondary">
                <div className="container text-center">
                    <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-6xl">Get in Touch</h1>
                    <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
                        We're here to help with all your hardware needs. Find us, call us, or send an email—we look forward to hearing from you.
                    </p>
                </div>
            </section>

            <section className="py-20 sm:py-32">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-8">
                            <Card className="bg-card border-border/50">
                                <CardHeader>
                                    <CardTitle className="font-headline text-2xl flex items-center gap-4">
                                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                                            <MapPin className="h-6 w-6" />
                                        </div>
                                        Visit Our Store
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-2 text-lg text-muted-foreground pl-10">
                                    <p>
                                        P&B Hardware<br />
                                        257 N Main Street<br />
                                        Cadott, WI 54727
                                    </p>
                                </CardContent>
                            </Card>
                             <Card className="bg-card border-border/50">
                                <CardHeader>
                                    <CardTitle className="font-headline text-2xl flex items-center gap-4">
                                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                                            <Phone className="h-6 w-6" />
                                        </div>
                                        Call Us
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-2 text-lg text-muted-foreground pl-10">
                                     <a href="tel:715-289-3143" className="hover:text-primary transition-colors">(715) 289-3143</a>
                                </CardContent>
                            </Card>
                             <Card className="bg-card border-border/50">
                                <CardHeader>
                                    <CardTitle className="font-headline text-2xl flex items-center gap-4">
                                       <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                                            <Mail className="h-6 w-6" />
                                        </div>
                                        Email Us
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-2 text-lg text-muted-foreground pl-10">
                                     <a href="mailto:pandbhardware@gmail.com" className="hover:text-primary transition-colors break-all">pandbhardware@gmail.com</a>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                        <Card className="bg-card border-border/50">
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center gap-4">
                                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                                        <Clock className="h-6 w-6" />
                                    </div>
                                    Business Hours
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3 text-lg text-muted-foreground">
                                    <li className="flex justify-between"><span>Monday:</span> <span className="font-medium text-foreground">6:30 AM – 5:00 PM</span></li>
                                    <li className="flex justify-between"><span>Tuesday:</span> <span className="font-medium text-foreground">6:30 AM – 5:00 PM</span></li>
                                    <li className="flex justify-between"><span>Wednesday:</span> <span className="font-medium text-foreground">6:30 AM – 5:30 PM</span></li>
                                    <li className="flex justify-between"><span>Thursday:</span> <span className="font-medium text-foreground">6:30 AM – 5:30 PM</span></li>
                                    <li className="flex justify-between"><span>Friday:</span> <span className="font-medium text-foreground">6:30 AM – 5:30 PM</span></li>
                                    <li className="flex justify-between"><span>Saturday:</span> <span className="font-medium text-foreground">6:30 AM – 12:00 PM</span></li>
                                    <li className="flex justify-between"><span>Sunday:</span> <span className="font-medium text-foreground">Closed</span></li>
                                </ul>
                                <p className="text-sm text-muted-foreground mt-4">*Holiday hours may vary. Please call ahead during major holidays.</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-card border-border/50 overflow-hidden">
                            <div className="aspect-h-4 aspect-w-3 lg:aspect-h-full lg:aspect-w-full h-full">
                                <iframe 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2836.969894411138!2d-91.15356192383838!3d44.94747767107062!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87fd41c8f1e55555%3A0x633a647721832168!2sP%26B%20Lumber%20%26%20Hardware!5e0!3m2!1sen!2sus!4v1719601453316!5m2!1sen!2sus&style=feature:all|element:labels|visibility:off&style=feature:road|element:geometry|color:0x363636"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={false}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Map to P&B Hardware"
                                    className="rounded-lg filter grayscale contrast-120 opacity-80"
                                ></iframe>
                            </div>
                        </Card>
                    </div>
                </div>
            </section>
        </div>
    );
}
