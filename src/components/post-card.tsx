
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/user-avatar";
import type { Post } from "@/types";
import { MapPin, MessageSquare, CalendarDays, ArrowRight, Eye } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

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

  return (
    <Card className="flex flex-col h-full shadow-md hover:shadow-lg transition-shadow duration-200 ease-in-out rounded-lg overflow-hidden border">
      <CardContent className="p-4 flex-grow space-y-3">
        <div className="flex justify-between items-center text-xs text-muted-foreground mb-1">
          {post.category ? (
            <Badge variant="secondary" className="font-normal">{post.category}</Badge>
          ) : <div />} {/* Placeholder to keep alignment if no category */}
          <span>{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</span>
        </div>

        <h3 className="text-md font-semibold leading-tight hover:text-primary transition-colors">
          <Link href={`/post/${post.id}`} passHref>
            {post.title}
          </Link>
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {post.description}
        </p>
        
        <div className="flex justify-between items-center text-sm pt-2">
          <div className="flex items-center space-x-2">
            <UserAvatar user={user} className="h-7 w-7" />
            <span className="text-foreground/90">{getFormattedUserName(user?.name)}</span>
          </div>
          {post.distanceMock && (
            <div className="flex items-center text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 mr-1" />
              <span>{post.distanceMock}</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="border-t p-3 flex justify-between items-center bg-secondary/30">
        <div className="text-sm font-medium text-foreground">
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
