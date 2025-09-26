
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { NeighborlyLogo } from '@/components/icons/logo';

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card text-card-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 lg:col-span-5">
            <Link href="/" className="flex items-center space-x-2 mb-3">
              <NeighborlyLogo className="h-7 w-7 text-primary" />
              <span className="font-bold font-headline text-2xl text-primary">
                Neighborly
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm">
              Connect with your community. Request help or offer your skills to neighbors around you.
            </p>
          </div>
          
          <div className="md:col-span-8 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h5 className="font-semibold font-headline mb-4 text-lg">Explore</h5>
              <ul className="space-y-3 text-sm">
                <li><Link href="/requests" className="text-muted-foreground hover:text-primary transition-colors">Requests</Link></li>
                <li><Link href="/offers" className="text-muted-foreground hover:text-primary transition-colors">Offers</Link></li>
                <li><Link href="/categories" className="text-muted-foreground hover:text-primary transition-colors">Categories</Link></li>
                <li><Link href="/post/new" className="text-muted-foreground hover:text-primary transition-colors">Post a Need</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold font-headline mb-4 text-lg">Legal</h5>
              <ul className="space-y-3 text-sm">
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
                 <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">FAQ</Link></li>
              </ul>
            </div>
             <div>
              <h5 className="font-semibold font-headline mb-4 text-lg">Connect</h5>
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
        </div>
        <div className="border-t border-border/40 pt-8 mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Neighborly. All rights reserved. Connect. Share. Thrive.
          </p>
        </div>
      </div>
    </footer>
  );
}
