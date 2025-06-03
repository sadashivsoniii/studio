
import { AiSuggestions } from "@/components/ai-suggestions";
import { PostCard } from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { mockPosts } from "@/lib/mock-data";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const recentPosts = mockPosts.slice(0, 4); // Show a few recent posts

  return (
    <div className="space-y-12">
      <section className="text-center py-8 rounded-lg bg-card shadow-md">
        <h1 className="text-3xl sm:text-4xl font-bold font-headline text-primary mb-4">
          Welcome to Neighborly!
        </h1>
        <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto px-2">
          Connect with your community. Request help or offer your skills to neighbors around you.
        </p>
        <Link href="/post/new" passHref>
          <Button size="lg">
            <PlusCircle className="mr-2 h-5 w-5" />
            Post a Request or Offer
          </Button>
        </Link>
      </section>

      <section>
        <AiSuggestions />
      </section>

      <section>
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <h2 className="text-2xl font-semibold font-headline">Recent Activity</h2>
          <Link href="/requests" passHref>
            <Button variant="outline">View All</Button>
          </Link>
        </div>
        {recentPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No recent posts yet. Be the first to create one!</p>
        )}
      </section>

       {/* Placeholder sections for future expansion */}
      <section className="py-8 bg-card rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold font-headline text-center mb-6">How It Works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-center px-4">
          <div>
            <div className="p-4 bg-primary/10 rounded-full inline-block mb-2">
              <PlusCircle className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold font-headline mb-1">Post a Need or Skill</h3>
            <p className="text-sm text-muted-foreground">Easily share what you need help with or how you can assist others.</p>
          </div>
          <div>
            <div className="p-4 bg-primary/10 rounded-full inline-block mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <h3 className="text-lg font-semibold font-headline mb-1">Connect Locally</h3>
            <p className="text-sm text-muted-foreground">Find neighbors in your postal code area for quick and easy connections.</p>
          </div>
          <div>
            <div className="p-4 bg-primary/10 rounded-full inline-block mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <h3 className="text-lg font-semibold font-headline mb-1">Build Trust</h3>
            <p className="text-sm text-muted-foreground">Verified users and reviews help foster a safe and reliable community.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
