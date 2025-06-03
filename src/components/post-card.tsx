
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/user-avatar";
import type { Post, Category } from "@/types";
import { MapPin, MessageSquare, CalendarDays, ArrowRight, Eye } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const { user } = post;

  const getFormattedUserName = (name?: string) => {
    if (!name) return 'Anonymous';
    const parts = name.split(' ');
    if (parts.length > 1) {
      return `${parts[0]} ${parts[parts.length - 1].charAt(0)}.`;
    }
    return name;
  };

  const getCategoryBadgeStyles = (category?: Category) => {
    switch (category) {
      case 'Education':
        return 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200';
      case 'Lending':
        return 'bg-sky-100 text-sky-700 hover:bg-sky-200';
      case 'Errands':
        return 'bg-amber-100 text-amber-700 hover:bg-amber-200';
      case 'Gardening':
        return 'bg-lime-100 text-lime-700 hover:bg-lime-200';
      case 'Repairs':
        return 'bg-orange-100 text-orange-700 hover:bg-orange-200';
      case 'Pet Care':
        return 'bg-cyan-100 text-cyan-700 hover:bg-cyan-200';
      case 'Tech Help':
        return 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200';
      case 'Moving':
        return 'bg-rose-100 text-rose-700 hover:bg-rose-200';
      case 'Cleaning':
          return 'bg-teal-100 text-teal-700 hover:bg-teal-200';
      default:
        return 'bg-secondary text-secondary-foreground hover:bg-secondary/80';
    }
  };

  return (
    <Card className="flex flex-col h-full shadow-md hover:shadow-lg transition-shadow duration-200 ease-in-out rounded-lg overflow-hidden border">
      <CardContent className="p-4 flex-grow space-y-3">
        <div className="flex justify-between items-center text-xs text-muted-foreground mb-2">
          {post.category ? (
            <Badge variant="outline" className={cn("font-normal border-none py-1 px-2 text-xs", getCategoryBadgeStyles(post.category))}>
              {post.category}
            </Badge>
          ) : <div />}
          <span>{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</span>
        </div>

        <h3 className="text-lg font-semibold leading-tight hover:text-primary transition-colors">
          <Link href={`/post/${post.id}`} passHref>
            {post.title}
          </Link>
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
          {post.description}
        </p>
        
        <div className="flex justify-between items-center text-sm pt-1">
          <div className="flex items-center space-x-2">
            <UserAvatar user={user} className="h-7 w-7" />
            <span className="text-foreground/90 text-sm">{getFormattedUserName(user?.name)}</span>
          </div>
          {post.distanceMock && (
            <div className="flex items-center text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 mr-1" />
              <span>{post.distanceMock}</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="border-t p-3 flex justify-between items-center bg-card">
        <div className="text-sm font-semibold text-foreground">
          {post.compensation ? post.compensation : (post.type === 'offer' ? 'Offered' : 'Requested')}
        </div>
        <Link href={`/post/${post.id}`} passHref>
          <Button size="sm" variant="default" className="shadow-sm hover:shadow-md transition-shadow text-xs h-8 px-3">
            {post.type === 'request' ? 'Offer Help' : 'View Offer'}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
