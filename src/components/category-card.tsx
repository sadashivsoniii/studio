
import Link from 'next/link';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import type { CategoryInfo } from '@/types';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  category: CategoryInfo;
  className?: string;
}

export function CategoryCard({ category, className }: CategoryCardProps) {
  const IconComponent = category.icon;

  return (
    <Link href={`/posts?category=${encodeURIComponent(category.name)}`} passHref legacyBehavior>
      <a className={cn("block h-full", className)}>
        <Card className="group h-full flex flex-col justify-between p-4 sm:p-5 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 border-border/60 hover:border-primary/50 cursor-pointer bg-card">
          <CardContent className="flex flex-col items-center text-center pt-2 sm:pt-4">
            {IconComponent && (
              <div className="mb-3 sm:mb-4 p-3 sm:p-4 bg-primary/10 rounded-full text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <IconComponent className="h-7 w-7 sm:h-8 sm:w-8" />
              </div>
            )}
            <h3 className="text-base sm:text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
              {category.name}
            </h3>
          </CardContent>
          <CardFooter className="p-0 mt-2 justify-center">
              <p className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center">
                View All <ArrowRight className="ml-1 h-3 w-3" />
              </p>
          </CardFooter>
        </Card>
      </a>
    </Link>
  );
}
