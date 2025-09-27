
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useAuth } from '@/contexts/auth-context';
import { signInWithGoogle, signInWithEmail } from '@/lib/firebase/auth';
import { useState } from "react";

export default function LoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const { user, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);


  const handleGoogleSignIn = async () => {
    setIsSubmitting(true);
    const firebaseUser = await signInWithGoogle();
    if (firebaseUser) {
      toast({
        title: "Signed In Successfully!",
        description: `Welcome back, ${firebaseUser.displayName || 'friend'}!`,
      });
      router.push('/');
    } else {
        toast({
            title: "Sign-in Failed",
            description: "Could not sign in with Google. Please try again.",
            variant: "destructive",
        });
        setIsSubmitting(false);
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const firebaseUser = await signInWithEmail(email, password);
    if (firebaseUser) {
      toast({
        title: "Signed In Successfully!",
        description: `Welcome back, ${firebaseUser.displayName || 'friend'}!`,
      });
      router.push('/');
    } else {
       toast({
            title: "Sign-in Failed",
            description: "Invalid email or password. Please try again.",
            variant: "destructive",
        });
       setIsSubmitting(false);
    }
  }

  if (loading) {
      return <div>Loading...</div>; // Or a spinner component
  }

  if (user) {
      router.push('/'); // Redirect if already logged in
      return null;
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-headline">Welcome Back!</CardTitle>
        <CardDescription>Log in to continue to Neighborly</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleEmailSignIn} className="space-y-4">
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
            />
          </div>
          <div className="grid gap-2">
             <div className="flex items-center">
              <Label htmlFor="password">Password</Label>
              <Link href="#" className="ml-auto inline-block text-sm underline">
                Forgot your password?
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
            {isSubmitting ? 'Logging in...' : 'Login'}
          </Button>
        </form>
        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>
         <Button variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={isSubmitting}>
            Sign in with Google
          </Button>
      </CardContent>
      <CardFooter className="flex flex-col space-y-2 text-center">
        <p className="text-sm text-muted-foreground">
          {"Don't have an account?"}
        </p>
        <Button variant="link" asChild>
          <Link href="/signup">Sign up</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
