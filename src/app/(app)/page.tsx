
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
      <section className="text-center py-12 md:py-16 rounded-xl bg-card shadow-lg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h1 className="text-4xl sm:text-5xl font-bold font-headline text-primary mb-6">
            Welcome to Neighborly!
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Connect with your community. Request help or offer your skills to neighbors around you.
            </p>
            <Link href="/post/new" passHref>
            <Button size="lg" className="py-3 px-8 text-lg">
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

      <section className="py-12 bg-card rounded-xl shadow-lg">
        <h2 className="text-3xl font-semibold font-headline text-center mb-10">How It Works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center px-4 sm:px-6">
          <div className="flex flex-col items-center">
            <div className="p-5 bg-primary/10 rounded-full inline-flex items-center justify-center mb-4">
              <PlusCircle className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-xl font-semibold font-headline mb-2">Post a Need or Skill</h3>
            <p className="text-base text-muted-foreground">Easily share what you need help with or how you can assist others.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="p-5 bg-primary/10 rounded-full inline-flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <h3 className="text-xl font-semibold font-headline mb-2">Connect Locally</h3>
            <p className="text-base text-muted-foreground">Find neighbors in your postal code area for quick and easy connections.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="p-5 bg-primary/10 rounded-full inline-flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <h3 className="text-xl font-semibold font-headline mb-2">Build Trust</h3>
            <p className="text-base text-muted-foreground">Verified users and reviews help foster a safe and reliable community.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
