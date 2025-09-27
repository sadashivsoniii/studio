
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
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (user) {
      router.push('/');
    }
  }, [user, router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // This is a placeholder for real authentication
    setTimeout(() => {
      if (email && password) {
         toast({
          title: "Demonstration Feature",
          description: "Email/password login requires a backend. Please use the Google Sign-In option for now if available, or this can be implemented.",
        });
      } else {
         toast({
          title: "Missing Information",
          description: "Please enter both email and password.",
          variant: "destructive"
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Card className="w-full max-w-md shadow-2xl bg-gray-800 text-white border-gray-700 rounded-lg">
      <CardContent className="p-6 sm:p-8 space-y-4">
        <form onSubmit={handleLogin}>
          <div className="space-y-4">
            <Input 
              type="email"
              placeholder="Email address or phone number"
              className="bg-gray-700 border-gray-600 text-white h-12 text-base placeholder:text-gray-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
            <Input 
              type="password"
              placeholder="Password"
              className="bg-gray-700 border-gray-600 text-white h-12 text-base placeholder:text-gray-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
            />
            <Button 
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg font-bold"
              disabled={isLoading}
            >
              {isLoading ? <Loader2 className="h-5 w-5 animate-spin"/> : 'Log in'}
            </Button>
          </div>
        </form>
        <div className="text-center">
            <Link href="#" className="text-sm text-blue-500 hover:underline">
                Forgotten password?
            </Link>
        </div>
        <Separator className="bg-gray-600"/>
        <div className="text-center">
             <Button asChild variant="default" className="bg-green-600 hover:bg-green-700 font-bold px-6 py-3 h-auto">
                <Link href="/signup">
                    Create new account
                </Link>
             </Button>
        </div>
      </CardContent>
    </Card>
  );
}
