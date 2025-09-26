
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Mail, KeyRound, User, MapPin, Loader2, LogIn } from "lucide-react";
import Link from "next/link";
import { NeighborlyLogo } from "@/components/icons/logo";
import { useToast } from "@/hooks/use-toast";

const GoogleIcon = () => <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.13-3.13C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/><path d="M1 1h22v22H1z" fill="none"/></svg>;

export default function SignupPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    toast({
      title: "Account Created! (Simulated)",
      description: "Welcome to Neighborly! Please log in to continue.",
    });
    // In a real app, you might redirect to login or a verification page
    // router.push('/login');
  };

  return (
    <Card className="w-full max-w-lg shadow-2xl border-primary/20 rounded-xl">
      <CardHeader className="text-center space-y-3 pt-8 px-6 sm:px-8">
         <Link href="/" className="flex items-center justify-center space-x-2 mb-3">
            <NeighborlyLogo className="h-12 w-12 text-primary" />
            <span className="font-bold font-headline text-4xl text-primary">
                Neighborly
            </span>
        </Link>
        <CardTitle className="text-3xl font-headline pt-2">Create an Account</CardTitle>
        <CardDescription className="text-base">Join your local community today!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 px-6 sm:px-8 py-8">
        <Button variant="outline" className="w-full justify-center h-12 text-base border-input hover:border-primary/50" onClick={handleSignup}>
          <GoogleIcon /> Sign up with Google
        </Button>
        
        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <Separator />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">
              Or create an account with email
            </span>
          </div>
        </div>

        <form className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Full Name</Label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="name" placeholder="John Doe" className="pl-10 text-base" />
            </div>
          </div>
           <div className="space-y-1.5">
            <Label htmlFor="email">Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="email" type="email" placeholder="you@example.com" className="pl-10 text-base" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="postalCode">Postal Code</Label>
            <div className="relative">
              <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="postalCode" placeholder="e.g., 90210" className="pl-10 text-base" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="password" type="password" placeholder="••••••••" className="pl-10 text-base" />
            </div>
          </div>
          <Button type="submit" className="w-full h-12 text-base font-medium" onClick={handleSignup} disabled={isLoading}>
            {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <User className="mr-2 h-5 w-5"/>}
            {isLoading ? "Creating Account..." : "Sign Up"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="text-center text-sm pb-8 px-6 sm:px-8">
        <p className="text-muted-foreground w-full">
          Already have an account?{' '}
          <Link href="/login" className="text-primary hover:underline font-medium" tabIndex={-1}>
            Sign In
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
