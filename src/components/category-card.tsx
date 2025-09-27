
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import type { CategoryInfo } from '@/types';
import { getCategoryColor } from '@/lib/utils';

interface CategoryCardProps {
  category: CategoryInfo;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const IconComponent = category.icon;
  const color = getCategoryColor(category.name);

  return (
    <Link href={`/posts?category=${encodeURIComponent(category.name)}`} passHref>
      <Card className="group shadow-md hover:shadow-lg transition-all duration-300 ease-in-out cursor-pointer h-full border-b-4" style={{borderBottomColor: color}}>
        <CardContent className="flex flex-col items-center justify-center text-center p-4 h-full">
          {IconComponent && (
            <div className="mb-3 p-3 bg-secondary rounded-full text-primary group-hover:scale-110 transition-transform">
              <IconComponent className="h-8 w-8" />
            </div>
          )}
          <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
            {category.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {category.description}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
