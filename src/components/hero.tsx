
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
         <section className="text-center relative py-20 md:py-28 overflow-hidden">
             <div 
                className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-blue-600/10 to-indigo-600/10 animated-gradient"
             />
             <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
            <div className="container relative">
                <h1 className="text-4xl md:text-6xl font-bold font-headline text-foreground mb-4 tracking-tighter">
                Welcome to <span className="text-primary">Neighborly</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Your trusted community platform. Connect with neighbors, request help, or offer your skills.
                </p>
                <div className="flex justify-center gap-4">
                    <Link href="/post/new" passHref>
                        <Button size="lg">
                            <PlusCircle className="mr-2 h-5 w-5" />
                            Post a Request or Offer
                        </Button>
                    </Link>
                    <Link href="#how-it-works" passHref>
                        <Button size="lg" variant="outline">
                            Learn More
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    )
}
