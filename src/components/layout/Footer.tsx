import Link from 'next/link';
import { Hammer, Mail, MapPin, Phone, Facebook } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="bg-secondary text-muted-foreground mt-auto border-t border-border/50">
      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-3">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Hammer className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold font-headline text-foreground">
                P&B Hardware
              </span>
            </Link>
            <p className="text-base mt-4">Your local hardware store in Cadott, Wisconsin. Quality products and friendly service since 1985.</p>
             <div className="flex items-center gap-4 mt-6">
                <a href="https://www.facebook.com/pblumbernhardware" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors">
                    <Facebook className="h-6 w-6" />
                </a>
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <h3 className="font-headline text-lg font-semibold text-foreground mb-6">Menu</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="lg:col-span-3">
            <h3 className="font-headline text-lg font-semibold text-foreground mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 mt-1 shrink-0 text-primary" />
                <a href="https://www.google.com/maps/place/P%26B+Lumber+%26+Hardware/@44.9474777,-91.1535619,17z/data=!3m1!4b1!4m6!3m5!1s0x87fd41c8f1e55555:0x633a647721832168!8m2!3d44.9474739!4d-91.150987!16s%2Fg%2F1td8qgfx?entry=ttu" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    257 N Main Street<br />Cadott, WI 54727
                </a>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3 shrink-0 text-primary" />
                <a href="tel:715-289-3143" className="hover:text-primary transition-colors">(715) 289-3143</a>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-3 shrink-0 text-primary" />
                <a href="mailto:pandbhardware@gmail.com" className="hover:text-primary transition-colors break-all">pandbhardware@gmail.com</a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
             <h3 className="font-headline text-lg font-semibold text-foreground mb-6">Join Our Newsletter</h3>
             <p className="mb-4">Get updates on new products, special offers, and DIY tips.</p>
             <form className="flex gap-2">
                <Input type="email" placeholder="Enter your email" className="bg-background" />
                <Button type="submit">Subscribe</Button>
             </form>
          </div>
        </div>
        
        <div className="border-t border-border/50 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} P&B Hardware. All Rights Reserved.</p>
          <p className="mt-4 md:mt-0">Website by Blake Dekan for Cadott Programming Club.</p>
        </div>
      </div>
    </footer>
  );
}
