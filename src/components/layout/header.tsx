
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NeighborlyLogo } from '@/components/icons/logo';
import { UserNav } from '@/components/layout/user-nav';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import type { NavItem } from '@/types';
import { Menu, Home, ListChecks, PlusCircle, MessageSquare, Bell, UserCircle, LogIn } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { useState, useEffect } from 'react';

const navItems: NavItem[] = [
  { title: 'Home', href: '/', icon: Home },
  { title: 'Requests', href: '/requests', icon: ListChecks },
  { title: 'Offers', href: '/offers', icon: ListChecks },
];

const protectedNavItems: NavItem[] = [
  { title: 'Post New', href: '/post/new', icon: PlusCircle },
  { title: 'Chat', href: '/chat', icon: MessageSquare },
  { title: 'Notifications', href: '/notifications', icon: Bell },
];

function useHeaderVisibility() {
  const [isHeaderVisible, setHeaderVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let mouseInTopArea = false;
    let hideTimeout: NodeJS.Timeout;

    const handleMouseMove = (event: MouseEvent) => {
        if (event.clientY < 80) { // If mouse is in top 80px
            if (!mouseInTopArea) {
                mouseInTopArea = true;
                setHeaderVisible(true);
                clearTimeout(hideTimeout);
            }
        } else {
            if (mouseInTopArea) {
                mouseInTopArea = false;
                // Only hide if not at top of page
                if (window.scrollY > 0) {
                   hideTimeout = setTimeout(() => setHeaderVisible(false), 500);
                }
            }
        }
    };
    
    const handleScroll = () => {
        if(mouseInTopArea) return; // Don't hide if mouse is at top

        if (window.scrollY <= 10) {
            setHeaderVisible(true);
        } else if (window.scrollY > lastScrollY) {
            // Scrolling down
            setHeaderVisible(false);
        } else {
            // Scrolling up
            setHeaderVisible(true);
        }
        lastScrollY = window.scrollY;
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('mousemove', handleMouseMove);
        clearTimeout(hideTimeout);
    };
  }, []);

  return isHeaderVisible;
}


export function Header() {
  const pathname = usePathname();
  const { user, loading } = useAuth();
  const isHeaderVisible = useHeaderVisibility();
  
  const allNavItems = user ? [...navItems, ...protectedNavItems] : navItems;

  return (
    <header className={cn(
        "fixed top-0 z-40 w-full border-b border-border/40 bg-background/95 shadow-sm backdrop-blur-sm transition-transform duration-300 ease-in-out",
        isHeaderVisible ? "translate-y-0" : "-translate-y-full"
      )}>
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <NeighborlyLogo className="h-6 w-6 text-primary" />
          <span className="hidden font-bold font-headline text-xl sm:inline-block text-primary">
            Neighborly
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {allNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition-colors hover:text-primary",
                pathname === item.href ? "text-primary font-semibold" : "text-muted-foreground",
              )}
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end space-x-2">
          {!loading && (
            user ? <UserNav /> : (
             <Link href="/login" passHref>
              <Button>
                <LogIn className="mr-2 h-4 w-4" /> Login
              </Button>
            </Link>
            )
          )}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px] flex flex-col p-0">
               <SheetHeader className="border-b p-4">
                 <Link href="/" className="flex items-center space-x-2">
                  <NeighborlyLogo className="h-6 w-6 text-primary" />
                  <span className="font-bold font-headline text-xl text-primary">
                    Neighborly
                  </span>
                </Link>
              </SheetHeader>
              <nav className="flex flex-col space-y-2 p-4 flex-grow">
                {allNavItems.map((item) => (
                  <Link
                    key={`mobile-${item.href}`}
                    href={item.href}
                    className={cn(
                      "flex items-center space-x-3 rounded-md p-3 transition-colors hover:bg-accent",
                      pathname === item.href ? "bg-accent text-primary font-semibold" : "text-foreground/80",
                    )}
                  >
                    {item.icon && <item.icon className="h-5 w-5" />}
                    <span>{item.title}</span>
                  </Link>
                ))}
                <hr className="my-2"/>
                {user && (
                  <Link
                      href={`/profile/${user.id}`}
                      className={cn(
                        "flex items-center space-x-3 rounded-md p-3 transition-colors hover:bg-accent",
                        pathname?.startsWith("/profile") ? "bg-accent text-primary font-semibold" : "text-foreground/80"
                      )}
                    >
                      <UserCircle className="h-5 w-5" />
                      <span>Profile</span>
                  </Link>
                )}
              </nav>
               {!user && !loading && (
                <div className="mt-auto p-4 border-t">
                   <Link href="/login" passHref>
                    <Button className="w-full">
                      <LogIn className="mr-2 h-4 w-4" /> Login / Sign Up
                    </Button>
                  </Link>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
