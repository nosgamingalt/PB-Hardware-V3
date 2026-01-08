import Link from 'next/link';
import { Hammer, Mail, MapPin, Phone } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products & Services' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground mt-auto">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Hammer className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline text-foreground">
                P&B Hardware
              </span>
            </Link>
            <p className="text-sm">Your local hardware store in Cadott, Wisconsin. Quality products and friendly service since 1985.</p>
          </div>
          
          <div>
            <h3 className="font-headline text-lg font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-headline text-lg font-semibold text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 mt-1 shrink-0" />
                <span>123 Main Street<br />Cadott, WI 54727</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3 shrink-0" />
                <a href="tel:715-555-1234" className="hover:text-primary transition-colors">(715) 555-1234</a>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-3 shrink-0" />
                <a href="mailto:pandbhardware@gmail.com" className="hover:text-primary transition-colors">pandbhardware@gmail.com</a>
              </li>
            </ul>
          </div>

          <div>
             <h3 className="font-headline text-lg font-semibold text-foreground mb-4">Hours</h3>
             <ul className="space-y-2 text-sm">
                <li><span className="font-semibold">Mon-Fri:</span> 8:00 AM - 6:00 PM</li>
                <li><span className="font-semibold">Saturday:</span> 8:00 AM - 4:00 PM</li>
                <li><span className="font-semibold">Sunday:</span> Closed</li>
             </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} P&B Hardware. All Rights Reserved.</p>
          <p className="mt-1">Website by Blake Dekan for Cadott Programming Club.</p>
        </div>
      </div>
    </footer>
  );
}
