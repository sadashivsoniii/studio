
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export default function SignupPage() {
  const { toast } = useToast();

  const handleGoogleSignUp = (e: React.MouseEvent) => {
    e.preventDefault();
    toast({
        title: "Backend Required",
        description: "Account creation requires a backend. This feature is for demonstration.",
    });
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
