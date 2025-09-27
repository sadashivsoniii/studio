
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { useEffect, useState } from "react";
import { Loader2, X } from "lucide-react";

export default function SignupPage() {
  const { toast } = useToast();
  const router = useRouter();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      router.push('/');
    }
  }, [user, router]);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Placeholder for signup logic
    setTimeout(() => {
      toast({
        title: "Demonstration Feature",
        description: "Account creation requires a backend. This is a UI demonstration.",
      });
      setIsLoading(false);
    }, 1500);
  };

  return (
     <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-md shadow-2xl bg-gray-800 text-white border-gray-700 rounded-lg relative">
        <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle className="text-3xl font-bold">Sign Up</CardTitle>
                    <CardDescription className="text-gray-400">It's quick and easy.</CardDescription>
                </div>
                <Link href="/login" passHref>
                    <Button variant="ghost" size="icon" className="text-gray-400 hover:bg-gray-700 hover:text-white">
                        <X className="h-6 w-6"/>
                    </Button>
                </Link>
            </div>
            <Separator className="bg-gray-700 mt-3"/>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSignup} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <Input placeholder="First name" className="bg-gray-700 border-gray-600 text-white h-10 placeholder:text-gray-400"/>
                <Input placeholder="Surname" className="bg-gray-700 border-gray-600 text-white h-10 placeholder:text-gray-400"/>
            </div>
            <Input placeholder="Mobile number or email address" className="bg-gray-700 border-gray-600 text-white h-10 placeholder:text-gray-400"/>
            <Input type="password" placeholder="New password" className="bg-gray-700 border-gray-600 text-white h-10 placeholder:text-gray-400"/>
            
            <p className="text-xs text-gray-400 pt-2">
                People who use our service may have uploaded your contact information to Neighborly. <Link href="#" className="text-blue-500 hover:underline">Learn more.</Link>
            </p>
             <p className="text-xs text-gray-400">
                By clicking Sign Up, you agree to our <Link href="#" className="text-blue-500 hover:underline">Terms</Link>, <Link href="#" className="text-blue-500 hover:underline">Privacy Policy</Link> and <Link href="#" className="text-blue-500 hover:underline">Cookies Policy</Link>. You may receive SMS notifications from us and can opt out at any time.
            </p>

            <div className="text-center pt-2">
                <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold text-lg px-8 h-10" disabled={isLoading}>
                    {isLoading ? <Loader2 className="h-5 w-5 animate-spin"/> : 'Sign Up'}
                </Button>
            </div>
            </form>
        </CardContent>
        </Card>
    </div>
  );
}
