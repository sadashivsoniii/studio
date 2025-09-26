
"use client";

import { PostCard } from "@/components/post-card";
import { mockPosts } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import { useState, useMemo } from "react";
import type { Post, CategoryInfo } from "@/types"; // Changed Category to CategoryInfo
import { categories as allCategories } from "@/types";

export default function RequestsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | "all">("all"); // Category name is a string

  const requests = useMemo(() => {
    return mockPosts.filter(post => post.type === 'request');
  }, []);

  const filteredRequests = useMemo(() => {
    return requests
      .filter(post => {
        const searchTermMatch = searchTerm === "" || 
                               post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                               post.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                               post.postalCode.includes(searchTerm);
        const categoryMatch = selectedCategory === "all" || post.category === selectedCategory;
        return searchTermMatch && categoryMatch;
      });
  }, [requests, searchTerm, selectedCategory]);

  return (
    <div className="space-y-8">
      <section className="bg-card p-4 sm:p-6 rounded-lg shadow-md">
        <h1 className="text-2xl sm:text-3xl font-bold font-headline mb-2">Service Requests</h1>
        <p className="text-muted-foreground mb-4">Find neighbors who need help with various tasks.</p>
        <div className="flex flex-col sm:flex-row gap-2 items-stretch">
          <Input 
            placeholder="Search requests (title, description, postal code)..." 
            className="w-full sm:flex-grow"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
           <Select 
            value={selectedCategory}
            onValueChange={(value) => setSelectedCategory(value as string | "all")}
          >
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {allCategories.map(cat => (
                <SelectItem key={cat.name} value={cat.name}>{cat.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </section>
      
      {filteredRequests.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRequests.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 bg-card rounded-lg shadow-md">
          <p className="text-xl text-muted-foreground">No requests match your criteria.</p>
          <p className="text-sm text-muted-foreground mt-2">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}

    