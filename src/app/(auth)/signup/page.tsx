
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { signInWithGoogle } from "@/lib/firebase/auth";

export default function SignupPage() {
  const { toast } = useToast();
  const router = useRouter();
  const { user, loading } = useAuth();

  const handleGoogleSignUp = async () => {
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
    }
  };

  if (loading) {
      return <div>Loading...</div>;
  }

  if (user) {
      router.push('/');
      return null;
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-headline">Create an Account</CardTitle>
        <CardDescription>Join Neighborly and start connecting with your community.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
            <p className="text-center text-sm text-muted-foreground">Get started by creating an account with Google.</p>
            <Button onClick={handleGoogleSignUp} className="w-full">
                Sign up with Google
            </Button>
        </div>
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
      </CardContent>
      <CardFooter className="flex flex-col space-y-2">
         <p className="text-sm text-muted-foreground">
          Already have an account?
        </p>
        <Button variant="outline" className="w-full" asChild>
          <Link href="/login">Log in</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
