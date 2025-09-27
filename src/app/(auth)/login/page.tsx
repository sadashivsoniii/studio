
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useAuth } from '@/contexts/auth-context';
import { signInWithGoogle, signInWithEmail } from '@/lib/firebase/auth';
import { useState } from "react";
import { NeighborlyLogo } from "@/components/icons/logo";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const { user, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);


  const handleGoogleSignIn = async () => {
    setIsSubmitting(true);
    try {
      const firebaseUser = await signInWithGoogle();
      if (firebaseUser) {
        toast({
          title: "Signed In Successfully!",
          description: `Welcome back, ${firebaseUser.displayName || 'friend'}!`,
        });
        router.push('/');
      } else {
          throw new Error("Google sign-in failed.");
      }
    } catch (error) {
       toast({
            title: "Sign-in Failed",
            description: "Could not sign in with Google. Please try again.",
            variant: "destructive",
        });
    } finally {
        setIsSubmitting(false);
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!email || !password) return;
    setIsSubmitting(true);
    try {
      const firebaseUser = await signInWithEmail(email, password);
      if (firebaseUser) {
        toast({
          title: "Signed In Successfully!",
          description: `Welcome back, ${firebaseUser.email || 'friend'}!`,
        });
        router.push('/');
      } else {
         throw new Error("Invalid credentials.");
      }
    } catch (error) {
       toast({
            title: "Sign-in Failed",
            description: "Invalid email or password. Please try again.",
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
      router.push('/'); // Redirect if already logged in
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
                <CardTitle className="text-2xl font-bold font-headline">Welcome Back</CardTitle>
                <CardDescription>Sign in to continue to your community.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleEmailSignIn} className="space-y-4">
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
                        <div className="flex items-center">
                            <Label htmlFor="password">Password</Label>
                            <Link href="#" className="ml-auto inline-block text-sm text-primary hover:underline">
                                Forgot password?
                            </Link>
                        </div>
                        <Input 
                            id="password" 
                            type="password" 
                            required 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={isSubmitting}
                        />
                    </div>
                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                        Sign In
                    </Button>
                </form>

                <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">
                            Or continue with
                        </span>
                    </div>
                </div>

                 <Button variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : (
                      <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 21.2 173.4 58.2l-67.2 67.2c-23.2-22.1-55.2-35.7-90.2-35.7-71.7 0-130.4 58.7-130.4 130.4s58.7 130.4 130.4 130.4c84.3 0 115.7-64.2 120.2-95.7H248v-85.3h236.1c2.3 12.7 3.9 26.9 3.9 41.4z"></path></svg>
                    )}
                    Sign in with Google
                </Button>

            </CardContent>
            <CardFooter className="flex justify-center text-sm">
                <p className="text-muted-foreground">
                    Don&apos;t have an account?&nbsp;
                    <Link href="/signup" className="font-semibold text-primary hover:underline">
                        Sign up
                    </Link>
                </p>
            </CardFooter>
        </Card>
    </div>
  );
}
