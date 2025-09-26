
import Link from 'next/link';
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/user-avatar";
import type { Post } from "@/types";
import { categoryMap } from '@/types';
import { MapPin, MessageSquare, CalendarDays } from "lucide-react";
import { formatDistanceToNow } from 'date-fns';
import { cn, getInitials } from '@/lib/utils';
import { StarRatingDisplay } from './star-rating-display';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const { user } = post;

  const getFormattedUserName = (name?: string) => {
    if (!name) return 'Anonymous';
    return name.split(' ')[0];
  };
  
  const categoryInfo = post.category ? categoryMap[post.category] : null;
  const categoryColor = categoryInfo?.color || 'gray';

  if (!user) {
    return null;
  }
  
  const userInitials = getInitials(user.name);

  return (
    <Card 
      className="group flex flex-col h-full shadow-md hover:shadow-xl transition-all duration-300 ease-in-out rounded-lg overflow-hidden border-border/70 hover:-translate-y-1 relative"
      style={{ '--category-color': categoryColor } as React.CSSProperties}
    >
      <div className="absolute top-0 left-0 h-1 w-full bg-[--category-color]"></div>
      <CardContent className="p-4 flex-grow flex flex-col space-y-3">
        <div className="flex justify-between items-start mb-1">
          <div className="flex items-center space-x-3">
            <UserAvatar user={user} initials={userInitials} className="h-10 w-10" />
            <div>
              <p className="text-md font-semibold text-foreground">{user?.name}</p>
              {user?.averageRating !== undefined && (
                <StarRatingDisplay rating={user.averageRating} size="sm" />
              )}
            </div>
          </div>
          <div className="text-right">
            {post.category && (
              <Badge 
                variant="default" 
                className="font-medium text-xs py-1 px-2.5"
                style={{ backgroundColor: categoryColor }}
              >
                {post.category}
              </Badge>
            )}
            <p className="text-xs text-muted-foreground mt-1">{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</p>
          </div>
        </div>

        <h3 className="text-lg font-semibold leading-snug group-hover:text-primary transition-colors line-clamp-2 flex-grow">
          <Link href={`/post/${post.id}`} passHref>
            {post.title}
          </Link>
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed min-h-[2.5rem]">
          {post.description}
        </p>

        <div className="flex items-center text-xs text-muted-foreground pt-1 space-x-4">
          {post.distanceMock && (
            <div className="flex items-center">
              <MapPin className="h-3.5 w-3.5 mr-1.5 text-primary" />
              <span>{post.distanceMock}</span>
            </div>
          )}
          {post.type === 'request' && post.availabilityMock && (
            <div className="flex items-center">
              <CalendarDays className="h-3.5 w-3.5 mr-1.5 text-primary" />
              <span>{post.availabilityMock}</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="border-t p-3 mt-auto flex justify-between items-center bg-card/50 dark:bg-background/20">
        <div className="text-md font-semibold text-primary">
          {post.compensation || (post.type === 'offer' ? 'View Details' : 'View Request')}
        </div>
        <Link href={`/post/${post.id}`} passHref>
          <Button size="sm" variant="default" className="text-xs h-8 px-4 py-2 bg-primary hover:bg-primary/90">
            {post.type === 'request' ? (
              <>
                <MessageSquare className="mr-1.5 h-4 w-4" /> Offer Help
              </>
            ) : (
              <>
                 Contact
              </>
            )}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
