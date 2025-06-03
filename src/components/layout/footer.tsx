
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { NeighborlyLogo } from '@/components/icons/logo';

export function Footer() {
  return (
    <footer className="border-t border-border/40 py-8 md:py-10 bg-card text-card-foreground">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-3">
              <NeighborlyLogo className="h-7 w-7 text-primary" />
              <span className="font-bold font-headline text-2xl text-primary">
                Neighborly
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Connect with your community. Request help or offer your skills to neighbors around you.
            </p>
          </div>
          <div>
            <h5 className="font-semibold font-headline mb-3 text-lg">Quick Links</h5>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us (Demo)</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact (Demo)</Link></li>
              <li><Link href="/faq" className="text-muted-foreground hover:text-primary transition-colors">FAQ (Demo)</Link></li>
              <li><Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service (Demo)</Link></li>
              <li><Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy (Demo)</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold font-headline mb-3 text-lg">Connect With Us</h5>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-border/40 pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Neighborly. All rights reserved. Connect. Share. Thrive.
          </p>
        </div>
      </div>
    </footer>
  );
}
