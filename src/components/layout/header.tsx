
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NeighborlyLogo } from '@/components/icons/logo';
import { UserNav } from '@/components/layout/user-nav'; // UserNav will handle conditional admin link
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import type { NavItem } from '@/types';
import { Menu, Home, ListChecks, PlusCircle, MessageSquare, Bell, UserCircle, LogIn, ShieldCheck } from 'lucide-react'; // Added LogIn, ShieldCheck
import { mockUsers } from '@/lib/mock-data'; // For profile link and conditional admin link

// For MVP, we'll use a mock logged-in user.
// In a real app, this would come from an auth context.
const currentUser = mockUsers[0]; // Assuming user1 (Alice) is a potential admin for demo
const isAdmin = currentUser?.id === 'user1'; // Example: Make Alice an admin for demo

const navItems: NavItem[] = [
  { title: 'Home', href: '/', icon: Home },
  { title: 'Requests', href: '/requests', icon: ListChecks },
  { title: 'Offers', href: '/offers', icon: ListChecks },
  { title: 'Post New', href: '/post/new', icon: PlusCircle },
  { title: 'Chat', href: '/chat', icon: MessageSquare }, // Keep enabled to show improved placeholder
  { title: 'Notifications', href: '/notifications', icon: Bell }, // Keep enabled
];

// Separate auth items for clarity
const authNavItems: NavItem[] = [
  { title: 'Login', href: '/login', icon: LogIn }
];

const adminNavItems: NavItem[] = [
  { title: 'Admin', href: '/admin', icon: ShieldCheck }
];

export function Header() {
  const pathname = usePathname();

  const allNavItems = currentUser ? [...navItems] : [...navItems, ...authNavItems];
  if (currentUser && isAdmin) {
    allNavItems.push(...adminNavItems);
  }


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
          {navItems.map((item) => ( // Main nav always shows core items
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
          {isAdmin && currentUser && ( // Admin link for desktop if admin and logged in
             <Link
              href="/admin"
              className={cn(
                "transition-colors hover:text-foreground/80",
                pathname === "/admin" ? "text-foreground" : "text-foreground/60"
              )}
            >
              Admin
            </Link>
          )}
        </nav>

        <div className="flex flex-1 items-center justify-end space-x-4">
          {currentUser ? <UserNav /> : (
             <Link href="/login" passHref>
              <Button variant="outline">
                <LogIn className="mr-2 h-4 w-4" /> Login
              </Button>
            </Link>
          )}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px] flex flex-col">
              <nav className="flex flex-col space-y-2 mt-8 flex-grow">
                {navItems.map((item) => (
                  <Link
                    key={`mobile-${item.href}`}
                    href={item.href}
                    className={cn(
                      "flex items-center space-x-3 rounded-md p-3 transition-colors hover:bg-accent hover:text-accent-foreground text-base",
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
                <hr className="my-2"/>
                {currentUser && (
                  <Link
                      href={`/profile/${currentUser.id}`} 
                      className={cn(
                        "flex items-center space-x-3 rounded-md p-3 transition-colors hover:bg-accent hover:text-accent-foreground text-base",
                        pathname?.startsWith("/profile") ? "bg-accent text-accent-foreground" : "text-foreground/80"
                      )}
                    >
                      <UserCircle className="h-5 w-5" />
                      <span>Profile</span>
                  </Link>
                )}
                {currentUser && isAdmin && (
                   <Link
                      href="/admin"
                      className={cn(
                        "flex items-center space-x-3 rounded-md p-3 transition-colors hover:bg-accent hover:text-accent-foreground text-base",
                        pathname === "/admin" ? "bg-accent text-accent-foreground" : "text-foreground/80"
                      )}
                    >
                      <ShieldCheck className="h-5 w-5" />
                      <span>Admin Panel</span>
                  </Link>
                )}
              </nav>
              {!currentUser && (
                <div className="mt-auto mb-4">
                   <Link href="/login" passHref className="block">
                    <Button className="w-full text-base py-3" size="lg">
                      <LogIn className="mr-2 h-5 w-5" /> Login / Sign Up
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
