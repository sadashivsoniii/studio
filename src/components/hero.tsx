
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Hero() {
    return (
         <section className="text-center relative py-20 md:py-28 lg:py-36 overflow-hidden">
             <div className="absolute inset-0 z-0">
                <Image 
                    src="https://picsum.photos/seed/hero/1600/900"
                    alt="Abstract background"
                    fill
                    className="object-cover"
                    data-ai-hint="abstract background"
                />
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
             </div>
            <div className="container relative z-10">
                <h1 className="text-4xl md:text-6xl font-bold font-headline text-foreground mb-4 tracking-tight">
                    Welcome to <span className="text-primary">Neighborly!</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                    Your trusted platform to connect with your community. Easily request help or offer your skills to neighbors around you.
                </p>
                <div className="flex justify-center gap-4">
                    <Link href="/post/new" passHref>
                        <Button size="lg">
                            <PlusCircle className="mr-2 h-5 w-5" />
                            Post a Request or Offer
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    )
}
