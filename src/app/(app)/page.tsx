
import { AiSuggestions } from "@/components/ai-suggestions";
import { CategoryCard } from "@/components/category-card";
import { PostCard } from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { mockPosts } from "@/lib/mock-data";
import { categories } from "@/types";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { HowItWorks } from "@/components/how-it-works";
import { Hero } from "@/components/hero";


export default function HomePage() {
  const recentRequests = mockPosts.filter(p => p.type === 'request').slice(0, 3);
  const recentOffers = mockPosts.filter(p => p.type === 'offer').slice(0, 3);
  const featuredCategories = categories.slice(0, 6);

  return (
    <div className="space-y-16">
      
      <Hero />
      
      <HowItWorks />
      
      {/* Categories Section */}
      <section>
        <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-3xl font-bold font-headline">Browse by Category</h2>
              <p className="text-muted-foreground">Find help or offer skills in areas that matter to you.</p>
            </div>
             <Button variant="link" asChild className="text-primary hidden sm:flex">
                <Link href="/categories">View All Categories <ArrowRight className="ml-2 h-4 w-4"/></Link>
            </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {featuredCategories.map((category) => (
            <CategoryCard key={category.name} category={category} />
          ))}
        </div>
        <div className="text-center mt-8 sm:hidden">
            <Button variant="outline" asChild>
                <Link href="/categories">View All Categories</Link>
            </Button>
        </div>
      </section>
      
      {/* AI Suggestions */}
      <section>
        <AiSuggestions />
      </section>

      {/* Recent Requests Section */}
      <section>
        <div className="flex justify-between items-end mb-6">
             <div>
              <h2 className="text-3xl font-bold font-headline">Nearby Requests</h2>
              <p className="text-muted-foreground">Help your neighbors with these recent requests.</p>
            </div>
            <Button variant="link" asChild className="text-primary">
                <Link href="/requests">View All <ArrowRight className="ml-2 h-4 w-4"/></Link>
            </Button>
        </div>
        
        {recentRequests.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentRequests.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No recent requests yet. Be the first to post!</p>
        )}
      </section>

       {/* Recent Offers Section */}
      <section>
        <div className="flex justify-between items-end mb-6">
             <div>
              <h2 className="text-3xl font-bold font-headline">Recent Offers</h2>
              <p className="text-muted-foreground">Check out what your neighbors are offering.</p>
            </div>
            <Button variant="link" asChild className="text-primary">
                <Link href="/offers">View All <ArrowRight className="ml-2 h-4 w-4"/></Link>
            </Button>
        </div>
        
        {recentOffers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentOffers.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No recent offers yet.</p>
        )}
      </section>
    </div>
  );
}
