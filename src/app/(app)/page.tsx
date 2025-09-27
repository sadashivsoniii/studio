
import { AiSuggestions } from "@/components/ai-suggestions";
import { CategoryCard } from "@/components/category-card";
import { PostCard } from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { mockPosts } from "@/lib/mock-data";
import { categories } from "@/types";
import { PlusCircle } from "lucide-react";
import Link from "next/link";


export default function HomePage() {
  const recentPosts = mockPosts.slice(0, 6);
  const featuredCategories = categories.slice(0, 6);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary mb-4">
          Welcome to Neighborly
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
          Your trusted platform to connect with your community. Easily request help or offer your skills to neighbors around you.
        </p>
        <Link href="/post/new" passHref>
          <Button size="lg">
            <PlusCircle className="mr-2 h-5 w-5" />
            Post a Request or Offer
          </Button>
        </Link>
      </section>

      {/* Categories Section */}
      <section>
        <h2 className="text-3xl font-semibold font-headline mb-6">Browse by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {featuredCategories.map((category) => (
            <CategoryCard key={category.name} category={category} />
          ))}
        </div>
        <div className="text-center mt-8">
            <Button variant="outline" asChild>
                <Link href="/categories">View All Categories</Link>
            </Button>
        </div>
      </section>
      
      {/* AI Suggestions */}
      <section>
        <AiSuggestions />
      </section>

      {/* Recent Activity Section */}
      <section>
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-semibold font-headline">Recent Activity</h2>
            <Button variant="link" asChild>
                <Link href="/posts">View All</Link>
            </Button>
        </div>
        
        {recentPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No recent posts yet. Be the first to post!</p>
        )}
      </section>
    </div>
  );
}
