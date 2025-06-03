
"use client"; // Add use client for potential future animations or interactive elements
import { AiSuggestions } from "@/components/ai-suggestions";
import { PostCard } from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { mockPosts } from "@/lib/mock-data";
import { PlusCircle, Users, Search, Handshake } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  const recentPosts = mockPosts.slice(0, 4); // Show a few recent posts

  return (
    <div className="space-y-12 md:space-y-16">
      <section className="relative text-center py-16 md:py-24 rounded-xl bg-gradient-to-br from-primary/10 via-background to-accent/10 shadow-xl overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url('/grid-pattern.svg')" }}></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 z-10">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-headline text-primary mb-6 animate-fade-in-down">
            Welcome to Neighborly!
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in-up delay-200">
            Your trusted platform to connect with your community. Easily request help or offer your skills to neighbors around you.
            </p>
            <Link href="/post/new" passHref>
            <Button size="lg" className="py-3 px-8 text-lg shadow-lg hover:shadow-primary/30 transition-shadow duration-300 animate-fade-in-up delay-400">
                <PlusCircle className="mr-2 h-6 w-6" />
                Post a Request or Offer
            </Button>
            </Link>
        </div>
      </section>

      <section>
        <AiSuggestions />
      </section>

      <section>
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <h2 className="text-3xl font-semibold font-headline">Recent Activity</h2>
          <Link href="/requests" passHref>
            <Button variant="outline" className="shadow-sm hover:shadow-md transition-shadow">View All</Button>
          </Link>
        </div>
        {recentPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-card rounded-lg shadow-md">
            <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-xl text-muted-foreground">No recent posts yet.</p>
            <p className="text-sm text-muted-foreground mt-2">Be the first to create one and engage with your community!</p>
          </div>
        )}
      </section>

      <section className="py-16 md:py-20 bg-card rounded-xl shadow-xl">
        <h2 className="text-3xl sm:text-4xl font-semibold font-headline text-center mb-12 md:mb-16">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center px-4 sm:px-6">
          <div className="flex flex-col items-center p-6 rounded-lg hover:shadow-2xl transition-shadow duration-300 bg-background/50">
            <div className="p-5 bg-primary/10 rounded-full inline-flex items-center justify-center mb-6 ring-4 ring-primary/20">
              <Search className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold font-headline mb-3">Discover Needs & Skills</h3>
            <p className="text-base text-muted-foreground">Easily share what you need help with or how you can assist others in your local area.</p>
          </div>
          <div className="flex flex-col items-center p-6 rounded-lg hover:shadow-2xl transition-shadow duration-300 bg-background/50">
             <div className="p-5 bg-accent/10 rounded-full inline-flex items-center justify-center mb-6 ring-4 ring-accent/20">
              <Users className="h-10 w-10 text-accent" />
            </div>
            <h3 className="text-2xl font-semibold font-headline mb-3">Connect Locally</h3>
            <p className="text-base text-muted-foreground">Find neighbors in your postal code area for quick, convenient, and meaningful connections.</p>
          </div>
          <div className="flex flex-col items-center p-6 rounded-lg hover:shadow-2xl transition-shadow duration-300 bg-background/50">
            <div className="p-5 bg-primary/10 rounded-full inline-flex items-center justify-center mb-6 ring-4 ring-primary/20">
              <Handshake className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold font-headline mb-3">Build Trust Together</h3>
            <p className="text-base text-muted-foreground">Verified users and community reviews help foster a safe, reliable, and supportive neighborhood.</p>
          </div>
        </div>
      </section>
      
      <style jsx global>{`
        @keyframes fade-in-down {
          0% {
            opacity: 0;
            transform: translateY(-20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.5s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
        }
        .delay-200 { animation-delay: 0.2s; }
        .delay-400 { animation-delay: 0.4s; }
      `}</style>
    </div>
  );
}
