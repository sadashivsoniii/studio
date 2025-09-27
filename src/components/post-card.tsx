
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/user-avatar";
import type { Post } from "@/types";
import { MapPin, CalendarDays, MessageSquare } from "lucide-react";
import { formatDistanceToNow } from 'date-fns';
import { getInitials } from '@/lib/utils';
import Image from 'next/image';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const { user } = post;
  
  if (!user) {
    return null; // Or a placeholder/loading state
  }

  const userInitials = getInitials(user.name);

  return (
    <Card className="flex flex-col h-full">
        <CardHeader>
            <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                    <UserAvatar user={user} initials={userInitials} />
                    <div>
                        <p className="font-semibold text-sm">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</p>
                    </div>
                </div>
                {post.category && <Badge variant="secondary">{post.category}</Badge>}
            </div>
            <CardTitle className="pt-2 font-headline text-lg">{post.title}</CardTitle>
        </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground line-clamp-2">{post.description}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center pt-4">
        <div className="text-sm font-semibold text-primary">
            {post.compensation || (post.type === 'offer' ? 'View Offer' : 'View Request')}
        </div>
        <Link href={`/post/${post.id}`} passHref>
          <Button size="sm">
            {post.type === 'request' ? (
                <>
                <MessageSquare className="mr-2 h-4 w-4" /> Offer Help
                </>
            ) : (
                'View Details'
            )}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
