import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/user-avatar";
import type { Post } from "@/types";
import { MapPin, MessageSquare, CalendarDays, ArrowRight } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const { user } = post;

  return (
    <Card className="flex flex-col h-full shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="pb-3">
        <div className="flex items-center space-x-3 mb-2">
          <UserAvatar user={user} className="h-10 w-10" />
          <div>
            <CardTitle className="text-lg font-headline">{post.title}</CardTitle>
            <p className="text-xs text-muted-foreground">
              Posted by {user?.name || 'Anonymous'}
            </p>
          </div>
        </div>
         <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            <span>{post.postalCode}</span>
            <span className="mx-1">&bull;</span>
            <span>{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</span>
          </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground mb-3 line-clamp-3">
          {post.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-2">
          <Badge variant={post.type === 'offer' ? 'default' : 'secondary'} className="capitalize">
            {post.type}
          </Badge>
          {post.category && <Badge variant="outline">{post.category}</Badge>}
          {post.status && <Badge variant="outline" className="capitalize bg-accent/20 text-accent-foreground">{post.status}</Badge>}
        </div>
        {post.scheduledTime && (
          <div className="text-xs text-muted-foreground flex items-center mt-2">
            <CalendarDays className="h-3 w-3 mr-1" />
            Scheduled for: {new Date(post.scheduledTime).toLocaleDateString()}
          </div>
        )}
      </CardContent>
      <CardFooter className="border-t pt-4 flex justify-between items-center">
        <Button variant="ghost" size="sm" disabled>
          <MessageSquare className="mr-2 h-4 w-4" />
          Message
        </Button>
        <Link href={`/post/${post.id}`} passHref>
          <Button size="sm">
            View Details <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
