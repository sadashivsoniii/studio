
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
import { NeighborlyLogo } from "@/components/icons/logo";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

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
    try {
      const firebaseUser = await signInWithGoogle();
      if (firebaseUser) {
        toast({
          title: "Account Created!",
          description: `Welcome to Neighborly, ${firebaseUser.displayName}!`,
        });
        router.push('/');
      } else {
        throw new Error("Google sign-up failed.");
      }
    } catch(error) {
       toast({
        title: "Sign-up Failed",
        description: "Could not sign up with Google. Please try again.",
        variant: "destructive",
      });
    } finally {
        setIsSubmitting(false);
    }
  };

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!name || !email || !password) return;
    setIsSubmitting(true);
    try {
      const firebaseUser = await createUserWithEmail(email, password, name);
      if(firebaseUser) {
          toast({
            title: "Account Created!",
            description: `Welcome to Neighborly, ${name}!`,
          });
          router.push('/');
      } else {
        throw new Error("Email might be in use.");
      }
    } catch (error) {
       toast({
        title: "Sign-up Failed",
        description: "Could not create an account. The email might already be in use.",
        variant: "destructive",
      });
    } finally {
        setIsSubmitting(false);
    }
  }

  if (loading) {
      return (
         <div className="flex items-center justify-center h-screen w-screen col-span-2">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      );
  }

  if (user) {
      router.push('/');
      return null;
  }

  return (
     <div className="flex items-center justify-center min-h-screen bg-secondary/50 px-4 py-12">
        <Card className="w-full max-w-md shadow-xl border-border/60">
            <CardHeader className="text-center">
                <Link href="/" className="flex flex-col items-center space-y-2 mb-4">
                    <NeighborlyLogo className="h-10 w-10 text-primary" />
                    <span className="font-bold font-headline text-3xl text-primary">
                        Neighborly
                    </span>
                </Link>
                <CardTitle className="text-2xl font-bold font-headline">Create an Account</CardTitle>
                <CardDescription>Join your local community today.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleEmailSignUp} className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input 
                            id="name" 
                            type="text" 
                            placeholder="John Doe" 
                            required 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            disabled={isSubmitting}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input 
                            id="email" 
                            type="email" 
                            placeholder="name@example.com" 
                            required 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={isSubmitting}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="password">Password</Label>
                        <Input 
                            id="password" 
                            type="password" 
                            required 
                            minLength={6}
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={isSubmitting}
                        />
                    </div>
                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                        Create Account
                    </Button>
                </form>

                <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">
                            Or sign up with
                        </span>
                    </div>
                </div>

                 <Button variant="outline" className="w-full" onClick={handleGoogleSignUp} disabled={isSubmitting}>
                      {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : (
                        <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 21.2 173.4 58.2l-67.2 67.2c-23.2-22.1-55.2-35.7-90.2-35.7-71.7 0-130.4 58.7-130.4 130.4s58.7 130.4 130.4 130.4c84.3 0 115.7-64.2 120.2-95.7H248v-85.3h236.1c2.3 12.7 3.9 26.9 3.9 41.4z"></path></svg>
                      )}
                    Sign up with Google
                </Button>

            </CardContent>
            <CardFooter className="flex flex-col items-center justify-center text-center gap-4">
                 <p className="text-sm text-muted-foreground">
                    Already have an account?&nbsp;
                    <Link href="/login" className="font-semibold text-primary hover:underline">
                        Log in
                    </Link>
                </p>
                 <p className="px-8 text-center text-xs text-muted-foreground">
                    By clicking continue, you agree to our{" "}
                    <Link href="#" className="underline underline-offset-4 hover:text-primary">
                        Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href="#" className="underline underline-offset-4 hover:text-primary">
                        Privacy Policy
                    </Link>
                    .
                </p>
            </CardFooter>
        </Card>
    </div>
  );
}
