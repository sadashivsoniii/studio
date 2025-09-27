
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { signInWithGoogle, createUserWithEmail } from "@/lib/firebase/auth";
import { useState } from "react";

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
      return <div>Loading...</div>;
  }

  if (user) {
      router.push('/');
      return null;
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-headline">Create an Account</CardTitle>
        <CardDescription>Join Neighborly and start connecting with your community.</CardDescription>
      </CardHeader>
      <CardContent>
         <form onSubmit={handleEmailSignUp} className="space-y-4">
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
            />
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
             {isSubmitting ? 'Creating Account...' : 'Create an account'}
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
         <Button variant="outline" className="w-full" onClick={handleGoogleSignUp} disabled={isSubmitting}>
            Sign up with Google
          </Button>
           <p className="px-8 text-center text-sm text-muted-foreground mt-4">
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
      </CardContent>
      <CardFooter className="flex flex-col space-y-2 text-center">
         <p className="text-sm text-muted-foreground">
          Already have an account?
        </p>
        <Button variant="link" asChild>
          <Link href="/login">Log in</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
