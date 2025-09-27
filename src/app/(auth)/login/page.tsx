
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { toast } = useToast();
  const router = useRouter();

  const handleFeatureInProgress = (featureName: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    toast({
      title: "Feature in Progress",
      description: `The "${featureName}" functionality is not yet implemented. This is a placeholder.`,
    });
  };
  
  const handleGoogleSignIn = (e: React.MouseEvent) => {
    e.preventDefault();
    toast({
        title: "Backend Required",
        description: "Signing in requires a backend. This feature is for demonstration.",
    });
    // In a real app, you'd navigate to a user's profile page upon success.
    // For now, let's just go home.
    router.push('/');
  }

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
