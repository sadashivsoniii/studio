
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { signInWithGoogle, createUserWithEmail } from "@/lib/firebase/auth";
import { useState } from "react";
import Image from "next/image";
import { NeighborlyLogo } from "@/components/icons/logo";
import { CardDescription, CardTitle } from "@/components/ui/card";

export default function SignupPage() {
  const { toast } = useToast();
  const router = useRouter();
  const { user, loading } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleGoogleSignUp = async () => {
    setIsSubmitting(true);
    const firebaseUser = await signInWithGoogle();
    if (firebaseUser) {
      toast({
        title: "Account Created!",
        description: `Welcome to Neighborly, ${firebaseUser.displayName}!`,
      });
      router.push('/');
    } else {
       toast({
        title: "Sign-up Failed",
        description: "Could not sign up with Google. Please try again.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    }
  };

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const firebaseUser = await createUserWithEmail(email, password, name);
    if(firebaseUser) {
        toast({
          title: "Account Created!",
          description: `Welcome to Neighborly, ${name}!`,
        });
        router.push('/');
    } else {
       toast({
        title: "Sign-up Failed",
        description: "Could not create an account. The email might already be in use.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    }
  }

  if (loading) {
      return (
         <div className="flex items-center justify-center h-screen w-screen col-span-2">
            Loading...
        </div>
      );
  }

  if (user) {
      router.push('/');
      return null;
  }

  return (
    <>
     <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8">
           <div className="flex flex-col items-center justify-center text-center">
            <Link href="/" className="flex items-center space-x-2 mb-6">
                <NeighborlyLogo className="h-8 w-8 text-primary" />
                <span className="font-bold font-headline text-3xl text-primary">
                    Neighborly
                </span>
            </Link>
            <CardTitle className="text-3xl font-bold font-headline">Create an Account</CardTitle>
            <CardDescription className="mt-2">Join your local community today</CardDescription>
          </div>
         <form onSubmit={handleEmailSignUp} className="space-y-6">
          <div className="space-y-4 rounded-md shadow-sm">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input 
                id="name" 
                type="text" 
                placeholder="John Doe" 
                required 
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isSubmitting}
                className="h-12"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="m@example.com" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
                className="h-12"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type="password" 
                required 
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isSubmitting}
                className="h-12"
              />
            </div>
          </div>

          <Button type="submit" className="w-full h-11" disabled={isSubmitting}>
             {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </Button>

           <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with
              </span>
            </div>
          </div>

         <Button variant="outline" className="w-full h-11" onClick={handleGoogleSignUp} disabled={isSubmitting}>
            Sign up with Google
          </Button>
        </form>
         <p className="mt-10 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-primary hover:underline">
                Log in
            </Link>
          </p>
           <p className="px-8 text-center text-sm text-muted-foreground">
          By clicking continue, you agree to our{" "}
          <Link
            href="#"
            className="underline underline-offset-4 hover:text-primary"
          >
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link
            href="#"
            className="underline underline-offset-4 hover:text-primary"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </div>
     </div>
      <div className="hidden lg:block relative">
         <Image
          src="https://picsum.photos/seed/community/1920/1080"
          alt="A vibrant community gathering"
          width={1920}
          height={1080}
          className="h-full w-full object-cover"
          data-ai-hint="happy people"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
         <div className="absolute bottom-10 left-10 text-white">
            <h2 className="text-4xl font-bold font-headline leading-tight">Connect. Share. Thrive.</h2>
            <p className="text-lg mt-2 max-w-md">Join a network of neighbors helping each other build a stronger community.</p>
        </div>
      </div>
    </>
  );
}
