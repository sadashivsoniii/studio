
import Link from 'next/link';
import Image from 'next/image'; // Not used directly if image is commented out, but good to keep for future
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

  return (
    <Card className="flex flex-col h-full shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 rounded-xl overflow-hidden border-border/60">
      <CardHeader className="pb-3 bg-card/50">
        <div className="flex items-start space-x-3 mb-2">
          <UserAvatar user={user} className="h-11 w-11 mt-1" />
          <div className="flex-grow">
            <CardTitle className="text-lg font-headline leading-tight hover:text-primary transition-colors">
              <Link href={`/post/${post.id}`} passHref>
                {post.title}
              </Link>
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              By <span className="font-medium text-foreground/80">{user?.name || 'Anonymous'}</span>
            </p>
          </div>
        </div>
         <div className="flex items-center space-x-2 text-xs text-muted-foreground pt-1">
            <MapPin className="h-3.5 w-3.5" />
            <span>{post.postalCode}</span>
            <span className="mx-1">&bull;</span>
            <CalendarDays className="h-3.5 w-3.5" />
            <span>{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</span>
          </div>
      </CardHeader>
      <CardContent className="flex-grow py-4">
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
          {post.description}
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge 
            variant={post.type === 'offer' ? 'default' : 'secondary'} 
            className="capitalize text-xs px-2.5 py-1 shadow-sm"
          >
            {post.type}
          </Badge>
          {post.category && <Badge variant="outline" className="text-xs px-2.5 py-1">{post.category}</Badge>}
          {post.status && <Badge variant="outline" className="capitalize bg-accent/20 text-accent-foreground text-xs px-2.5 py-1">{post.status}</Badge>}
        </div>
        {post.scheduledTime && (
          <div className="text-xs text-muted-foreground flex items-center mt-3">
            <CalendarDays className="h-3.5 w-3.5 mr-1.5" />
            Scheduled: {new Date(post.scheduledTime).toLocaleDateString()}
          </div>
        )}
      </CardContent>
      <CardFooter className="border-t pt-4 flex justify-between items-center bg-card/30">
        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary" disabled>
          <MessageSquare className="mr-2 h-4 w-4" />
          Message
        </Button>
        <Link href={`/post/${post.id}`} passHref>
          <Button size="sm" variant="default" className="shadow-sm hover:shadow-md transition-shadow">
            View Details <Eye className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
