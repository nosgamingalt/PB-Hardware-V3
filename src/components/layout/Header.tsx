"use client";

import Link from 'next/link';
import { Hammer, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products & Services' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const NavLinks = ({ inSheet }: { inSheet?: boolean }) => (
    <nav className={cn(
      "flex items-center gap-8",
      inSheet ? "flex-col items-start gap-6 pt-12" : "hidden md:flex"
    )}>
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "text-lg font-medium transition-colors hover:text-primary relative after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform",
            pathname === link.href ? "text-primary after:scale-x-100" : "text-foreground/80",
            inSheet && "text-3xl"
          )}
          onClick={() => setIsOpen(false)}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-lg">
      <div className="container flex h-24 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Hammer className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold font-headline text-foreground">
            P&B Hardware
          </span>
        </Link>

        <NavLinks />

        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-7 w-7" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[80vw] bg-secondary p-8">
                <div className="flex justify-between items-center mb-8">
                    <Link href="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
                        <Hammer className="h-8 w-8 text-primary" />
                    </Link>
                </div>
              <NavLinks inSheet />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
