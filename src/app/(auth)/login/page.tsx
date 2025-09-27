
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useAuth } from '@/contexts/auth-context';
import { signInWithGoogle } from '@/lib/firebase/auth';

export default function LoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const { user, loading } = useAuth();

  const handleGoogleSignIn = async () => {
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
    }
  };

  if (loading) {
      return <div>Loading...</div>; // Or a spinner component
  }

  if (user) {
      router.push('/'); // Redirect if already logged in
      return null;
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-headline">Welcome Back!</CardTitle>
        <CardDescription>Log in to continue to Neighborly</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
            <p className="text-center text-sm text-muted-foreground">Sign in with your social account</p>
            <Button onClick={handleGoogleSignIn} className="w-full">
                Sign in with Google
            </Button>
        </div>
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Or
            </span>
          </div>
        </div>
        <p className="px-8 text-center text-sm text-muted-foreground">
            This is a placeholder for a traditional email/password login form.
        </p>
      </CardContent>
      <CardFooter className="flex flex-col space-y-2">
        <p className="text-sm text-muted-foreground">
          {"Don't have an account?"}
        </p>
        <Button variant="outline" className="w-full" asChild>
          <Link href="/signup">Sign up</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
