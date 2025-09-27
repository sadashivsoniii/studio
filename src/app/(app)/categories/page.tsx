
import { CategoryCard } from "@/components/category-card";
import { categories } from "@/types";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AllCategoriesPage() {
  return (
    <div className="space-y-8">
       <div className="flex items-center gap-4">
        <Link href="/" passHref>
            <Button variant="outline" size="icon">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to Home</span>
            </Button>
        </Link>
        <div>
            <h1 className="text-3xl font-bold font-headline">All Categories</h1>
            <p className="text-muted-foreground">Find help or offer skills across all available categories.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
        {categories.map((category) => (
          <CategoryCard key={category.name} category={category} />
        ))}
      </div>
    </div>
  );
}

    
    
