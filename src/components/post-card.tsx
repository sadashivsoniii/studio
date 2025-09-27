
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/user-avatar";
import type { Post } from "@/types";
import { MapPin, CalendarDays, MessageSquare } from "lucide-react";
import { formatDistanceToNow } from 'date-fns';
import { getInitials, getCategoryColor } from '@/lib/utils';
import { StarRatingDisplay } from '@/components/star-rating-display';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const { user } = post;
  
  if (!user) {
    return null; // Or a placeholder/loading state
  }

  const userInitials = getInitials(user.name);
  const categoryColor = getCategoryColor(post.category);
  
  const isValidDate = post.scheduledTime && !isNaN(new Date(post.scheduledTime).getTime());

  return (
    <Card 
        className="flex flex-col h-full group overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 border-t-4"
        style={{ borderTopColor: categoryColor }}
    >
        <CardHeader>
            <div className="flex items-start justify-between gap-2">
                <div className="flex items-center space-x-3">
                    <UserAvatar user={user} initials={userInitials} />
                    <div>
                        <p className="font-semibold text-sm leading-tight">{user.name}</p>
                        {user.averageRating && <StarRatingDisplay rating={user.averageRating} size="sm" showText={false} />}
                    </div>
                </div>
                 <div className="text-right shrink-0">
                    {post.category && <Badge variant="secondary" style={{
                        backgroundColor: `${categoryColor}20`, // 20 for alpha
                        color: categoryColor,
                        borderColor: `${categoryColor}40` // 40 for alpha
                    }}>{post.category}</Badge>}
                    <p className="text-xs text-muted-foreground mt-1">{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</p>
                </div>
            </div>
            <CardTitle className="pt-3 font-headline text-lg group-hover:text-primary transition-colors">{post.title}</CardTitle>
        </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground line-clamp-2">{post.description}</p>
        <div className="flex items-center text-xs text-muted-foreground mt-3 gap-4">
            {post.postalCode && <div className="flex items-center gap-1"><MapPin className="h-3 w-3"/>{post.postalCode}</div>}
            {post.scheduledTime && (
              <div className="flex items-center gap-1">
                <CalendarDays className="h-3 w-3"/>
                {isValidDate 
                  ? formatDistanceToNow(new Date(post.scheduledTime), { addSuffix: true })
                  : post.scheduledTime
                }
              </div>
            )}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center pt-4 mt-auto bg-secondary/30 px-6 py-3">
        <div className="text-sm font-semibold text-primary truncate">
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
