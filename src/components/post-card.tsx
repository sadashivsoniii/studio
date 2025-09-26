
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
    return name;
  };

  const categoryInfo = post.category ? categoryMap[post.category] : null;
  const categoryColors = {
    border: categoryInfo?.borderColor || 'bg-muted',
    badgeBg: categoryInfo?.badgeColors || 'bg-secondary',
    badgeText: 'text-secondary-foreground', // Keeping text color consistent for now
  };

  if (!user) {
    return null;
  }

  const userInitials = getInitials(user.name);

  return (
    <Card className="group flex flex-col h-full shadow-md hover:shadow-xl transition-all duration-300 ease-in-out rounded-lg overflow-hidden border border-border/70 hover:-translate-y-1">
      <div className={cn("h-1.5 w-full", categoryColors.border)} />

      <CardContent className="p-4 flex-grow flex flex-col space-y-2">
        <div className="flex justify-between items-start mb-1">
          <div className="flex items-center space-x-2">
            <UserAvatar user={user} initials={userInitials} className="h-9 w-9" />
            <div>
              <p className="text-sm font-semibold text-foreground">{getFormattedUserName(user?.name)}</p>
              {user?.averageRating !== undefined && (
                <StarRatingDisplay rating={user.averageRating} size="sm" />
              )}
            </div>
          </div>
          <div className="text-right">
            {post.category && (
              <Badge variant="outline" className={cn("font-medium text-xs py-0.5 px-1.5 border-none", categoryColors.badgeBg, categoryColors.badgeText)}>
                {post.category}
              </Badge>
            )}
            <p className="text-xs text-muted-foreground mt-0.5">{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</p>
          </div>
        </div>

        <h3 className="text-lg font-semibold leading-snug group-hover:text-primary transition-colors line-clamp-2 flex-grow">
          <Link href={`/post/${post.id}`} passHref>
            {post.title}
          </Link>
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed min-h-[3.75rem]">
          {post.description}
        </p>

        <div className="flex items-center text-xs text-muted-foreground pt-1 space-x-3">
          {post.distanceMock && (
            <div className="flex items-center">
              <MapPin className="h-3.5 w-3.5 mr-1 text-primary" />
              <span>{post.distanceMock}</span>
            </div>
          )}
          {post.type === 'request' && post.availabilityMock && (
            <div className="flex items-center">
              <CalendarDays className="h-3.5 w-3.5 mr-1 text-primary" />
              <span>{post.availabilityMock}</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="border-t p-3 mt-auto flex justify-between items-center bg-card">
        <div className="text-sm font-semibold text-primary">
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
