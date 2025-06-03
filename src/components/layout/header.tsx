"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NeighborlyLogo } from '@/components/icons/logo';
import { UserNav } from '@/components/layout/user-nav';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import type { NavItem } from '@/types';
import { Menu, Home, ListChecks, PlusCircle, MessageSquare, Bell, UserCircle } from 'lucide-react';

const navItems: NavItem[] = [
  { title: 'Home', href: '/', icon: Home },
  { title: 'Requests', href: '/requests', icon: ListChecks },
  { title: 'Offers', href: '/offers', icon: ListChecks },
  { title: 'Post New', href: '/post/new', icon: PlusCircle },
  { title: 'Chat', href: '/chat', icon: MessageSquare, disabled: true },
  { title: 'Notifications', href: '/notifications', icon: Bell, disabled: true },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <NeighborlyLogo className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline sm:inline-block text-primary">
            Neighborly
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition-colors hover:text-foreground/80",
                pathname === item.href ? "text-foreground" : "text-foreground/60",
                item.disabled && "cursor-not-allowed opacity-50"
              )}
              aria-disabled={item.disabled}
              tabIndex={item.disabled ? -1 : undefined}
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end space-x-4">
          <UserNav />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col space-y-4 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center space-x-2 rounded-md p-2 transition-colors hover:bg-accent hover:text-accent-foreground",
                      pathname === item.href ? "bg-accent text-accent-foreground" : "text-foreground/80",
                       item.disabled && "cursor-not-allowed opacity-50"
                    )}
                    aria-disabled={item.disabled}
                    tabIndex={item.disabled ? -1 : undefined}
                  >
                    {item.icon && <item.icon className="h-5 w-5" />}
                    <span>{item.title}</span>
                  </Link>
                ))}
                <Link
                    href={`/profile/${mockUsers[0].id}`} // Assuming userNav uses mockUsers[0]
                    className={cn(
                      "flex items-center space-x-2 rounded-md p-2 transition-colors hover:bg-accent hover:text-accent-foreground",
                      pathname?.startsWith("/profile") ? "bg-accent text-accent-foreground" : "text-foreground/80"
                    )}
                  >
                    <UserCircle className="h-5 w-5" />
                    <span>Profile</span>
                  </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

// Mock user data for profile link in mobile menu
const mockUsers = [{ id: "user1" }];
