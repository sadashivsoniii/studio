
import { PostCard } from "@/components/post-card";
import { mockPosts } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export default function OffersPage() {
  const offers = mockPosts.filter(post => post.type === 'offer');

  return (
    <div className="space-y-8">
      <section className="bg-card p-4 sm:p-6 rounded-lg shadow-md">
        <h1 className="text-2xl sm:text-3xl font-bold font-headline mb-2">Service Offers</h1>
        <p className="text-muted-foreground mb-4">Discover neighbors offering their skills and services.</p>
         <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
          <Input placeholder="Search offers or filter by postal code..." className="w-full sm:max-w-sm" />
          <Button variant="outline" className="w-full sm:w-auto">
            <Search className="h-4 w-4 mr-2" />Filter
          </Button>
        </div>
      </section>
      
      {offers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 bg-card rounded-lg shadow-md">
          <p className="text-xl text-muted-foreground">No active offers at the moment.</p>
          <p className="text-sm text-muted-foreground mt-2">Check back later or consider posting a request!</p>
        </div>
      )}
    </div>
  );
}
