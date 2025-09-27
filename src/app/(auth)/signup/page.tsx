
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
import { createUserWithEmailAndPassword, updateProfile, auth } from "@/lib/firebase/auth";

export default function SignupPage() {
  const { toast } = useToast();
  const router = useRouter();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (user) {
      router.push('/');
    }
  }, [user, router]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!firstName || !surname || !email || !password) {
        toast({
            title: "Missing fields",
            description: "Please fill out all fields.",
            variant: "destructive",
        });
        setIsLoading(false);
        return;
    }

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        
        // Update the user's profile with their name
        await updateProfile(userCredential.user, {
            displayName: `${firstName} ${surname}`,
        });

        toast({
            title: "Account Created!",
            description: "Welcome to Neighborly! You are now being logged in.",
        });

        // The onAuthChange listener in AuthContext will handle the redirect
        router.push('/');

    } catch (error: any) {
        console.error("Signup failed:", error);
        toast({
            title: "Sign-up Failed",
            description: error.message || "Could not create your account. Please try again.",
            variant: "destructive",
        });
    } finally {
        setIsLoading(false);
    }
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
                <Input placeholder="First name" className="bg-gray-700 border-gray-600 text-white h-10 placeholder:text-gray-400" value={firstName} onChange={(e) => setFirstName(e.target.value)} disabled={isLoading} />
                <Input placeholder="Surname" className="bg-gray-700 border-gray-600 text-white h-10 placeholder:text-gray-400" value={surname} onChange={(e) => setSurname(e.target.value)} disabled={isLoading}/>
            </div>
            <Input placeholder="Email address" type="email" className="bg-gray-700 border-gray-600 text-white h-10 placeholder:text-gray-400" value={email} onChange={(e) => setEmail(e.target.value)} disabled={isLoading}/>
            <Input type="password" placeholder="New password" className="bg-gray-700 border-gray-600 text-white h-10 placeholder:text-gray-400" value={password} onChange={(e) => setPassword(e.target.value)} disabled={isLoading}/>
            
            <p className="text-xs text-gray-400 pt-2">
                By clicking Sign Up, you agree to our <Link href="#" className="text-blue-500 hover:underline">Terms</Link>, <Link href="#" className="text-blue-500 hover:underline">Privacy Policy</Link> and <Link href="#" className="text-blue-500 hover:underline">Cookies Policy</Link>.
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
