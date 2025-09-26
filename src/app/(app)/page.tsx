
"use client";
import { AiSuggestions } from "@/components/ai-suggestions";
import { PostCard } from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { mockPosts, mockUsers } from "@/lib/mock-data";
import { PlusCircle, Users, Search, Handshake, ChevronDown, Lightbulb } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { categories as allCategoriesWithIcons, categoryMap, type Category as CategoryName } from "@/types";
import type { Post } from "@/types";
import { CategoryCard } from "@/components/category-card"; // Import the new component

export default function HomePage() {
  // Data for "Nearby Requests" - first 3 posts of type 'request'
  const nearbyRequests: Post[] = mockPosts.filter(post => post.type === 'request').slice(0, 3);
  // Data for "Recent Offers" - first 4 posts of type 'offer'
  const recentOffers: Post[] = mockPosts.filter(post => post.type === 'offer').slice(0, 4);

  // Placeholder for current user location - used by AiSuggestions
  // In a real app, this would come from user profile or geolocation
  const currentUserPostalCode = mockUsers[0]?.postalCode || "90210";

  const popularCategories = allCategoriesWithIcons.slice(0, 8); // Display first 8 categories for this section


  return (
    <div className="space-y-12 md:space-y-16">
      {/* Hero Section */}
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

      {/* Browse by Category Section */}
      <section className="py-12 md:py-16">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold font-headline mb-3">
            Browse by <span className="bg-gradient-to-r from-blue-500 via-primary to-purple-600 bg-clip-text text-transparent">Category</span>
          </h2>
          <p className="text-md sm:text-lg text-muted-foreground max-w-xl mx-auto">
            Find help or offer your skills in these popular categories
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
          {allCategoriesWithIcons.slice(0, 6).map((category) => (
            <CategoryCard key={category.name} category={category} />
          ))}
        </div>
         <div className="text-center mt-10">
            <Button variant="outline" asChild>
                <Link href="/categories">View All Categories &rarr;</Link>
            </Button>
        </div>
      </section>

      {/* AI Suggestions */}
      <section>
        <AiSuggestions />
      </section>

      {/* Nearby Requests Section */}
      <section>
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <div>
            <h2 className="text-3xl font-semibold font-headline text-primary">Nearby Requests</h2>
            <p className="text-muted-foreground mt-1">Help your neighbors with these recent requests</p>
          </div>
          <div className="flex items-center gap-3">
            <Select defaultValue="all">
              <SelectTrigger className="w-auto h-9 text-sm bg-white shadow-sm">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {allCategoriesWithIcons.map(cat => (
                  <SelectItem key={cat.name} value={cat.name}>{cat.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Link href="/requests" passHref>
              <Button variant="link" className="text-primary hover:underline p-0 h-auto">View All &rarr;</Button>
            </Link>
          </div>
        </div>
        {nearbyRequests.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearbyRequests.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-card rounded-lg shadow-md">
            <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-xl text-muted-foreground">No nearby requests found.</p>
          </div>
        )}
        {nearbyRequests.length > 0 && (
            <div className="text-center mt-8">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 hover:text-primary px-6 py-2 h-10">
                    Load More Requests
                </Button>
            </div>
        )}
      </section>

      {/* Recent Offers Section */}
      <section>
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <div>
            <h2 className="text-3xl font-semibold font-headline">Recent Offers</h2>
            <p className="text-muted-foreground mt-1">Skills and services offered by people in your area</p>
          </div>
          <Link href="/offers" passHref>
            <Button variant="link" className="text-primary hover:underline p-0 h-auto">View All &rarr;</Button>
          </Link>
        </div>
        {recentOffers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {recentOffers.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-card rounded-lg shadow-md">
            <Handshake className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-xl text-muted-foreground">No recent offers yet.</p>
          </div>
        )}
      </section>


      {/* How It Works Section */}
      <section className="py-16 md:py-20 bg-card rounded-xl shadow-xl">
        <h2 className="text-3xl sm:text-4xl font-semibold font-headline text-center mb-12 md:mb-16">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center px-4 sm:px-6">
          <div className="relative flex flex-col items-center p-6 rounded-lg hover:shadow-2xl transition-shadow duration-300 bg-background/50">
             <div className="absolute -top-3 -left-3 flex items-center justify-center h-10 w-10 rounded-full bg-primary text-primary-foreground font-bold text-xl shadow-md">1</div>
            <div className="relative p-5 bg-gradient-to-br from-primary/10 to-primary/20 rounded-full inline-flex items-center justify-center mb-6 ring-2 ring-primary/30">
              <Search className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold font-headline mb-3">Discover Needs & Skills</h3>
            <p className="text-base text-muted-foreground">Easily share what you need help with or how you can assist others in your local area.</p>
          </div>
          <div className="relative flex flex-col items-center p-6 rounded-lg hover:shadow-2xl transition-shadow duration-300 bg-background/50">
              <div className="absolute -top-3 -left-3 flex items-center justify-center h-10 w-10 rounded-full bg-accent text-accent-foreground font-bold text-xl shadow-md">2</div>
             <div className="relative p-5 bg-gradient-to-br from-accent/10 to-accent/20 rounded-full inline-flex items-center justify-center mb-6 ring-2 ring-accent/30">
              <Users className="h-10 w-10 text-accent" />
            </div>
            <h3 className="text-2xl font-semibold font-headline mb-3">Connect Locally</h3>
            <p className="text-base text-muted-foreground">Find neighbors in your postal code area for quick, convenient, and meaningful connections.</p>
          </div>
          <div className="relative flex flex-col items-center p-6 rounded-lg hover:shadow-2xl transition-shadow duration-300 bg-background/50">
             <div className="absolute -top-3 -left-3 flex items-center justify-center h-10 w-10 rounded-full bg-primary text-primary-foreground font-bold text-xl shadow-md">3</div>
            <div className="relative p-5 bg-gradient-to-br from-primary/10 to-primary/20 rounded-full inline-flex items-center justify-center mb-6 ring-2 ring-primary/30">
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
    
