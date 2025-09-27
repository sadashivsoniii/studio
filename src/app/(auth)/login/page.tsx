
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { signInWithGoogle } from "@/lib/firebase/auth";

export default function LoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const { user } = useAuth();
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  useEffect(() => {
    // If user is already logged in, redirect them to the homepage.
    if (user) {
      router.push('/');
    }
  }, [user, router]);

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    try {
      const user = await signInWithGoogle();
      if (user) {
        toast({
          title: "Login Successful",
          description: `Welcome back, ${user.displayName}!`,
        });
        // The onAuthChange listener in AuthContext will handle the redirect
      } else {
        throw new Error("Google sign in failed.");
      }
    } catch (error) {
      console.error("Google Sign-In failed:", error);
      toast({
        title: "Login Failed",
        description: "Could not sign in with Google. Please try again.",
        variant: "destructive",
      });
      setIsGoogleLoading(false);
    }
  };


  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-headline">Welcome Back!</CardTitle>
        <CardDescription>Log in to continue to Neighborly</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Placeholder for Email/Password form */}
        <div className="space-y-2">
            <p className="text-center text-sm text-muted-foreground">Sign in with your social account</p>
            <Button onClick={handleGoogleSignIn} className="w-full" disabled={isGoogleLoading}>
                {isGoogleLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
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
