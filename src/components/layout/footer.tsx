
import Link from 'next/link';
import { Facebook, Twitter, Instagram } from 'lucide-react';
import { NeighborlyLogo } from '@/components/icons/logo';

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card text-card-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="md:col-span-1 lg:col-span-1">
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
          
          <div className="md:col-span-1 lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h5 className="font-semibold font-headline mb-4 text-lg">Quick Links</h5>
              <ul className="space-y-3 text-sm">
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold font-headline mb-4 text-lg">Legal</h5>
              <ul className="space-y-3 text-sm">
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
             <div>
              <h5 className="font-semibold font-headline mb-4 text-lg">Connect with us</h5>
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
                  <LinkedinIcon className="h-6 w-6" />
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
