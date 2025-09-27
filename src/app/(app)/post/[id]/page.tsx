
"use client";
import Link from 'next/link';
import Image from 'next/image';
import { UserAvatar } from "@/components/user-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { mockPosts, mockUsers } from "@/lib/mock-data";
import { ArrowLeft, CalendarDays, Share2, MapPin, MessageSquare, Tag, Phone } from "lucide-react";
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { getInitials } from '@/lib/utils';
import { StarRatingDisplay } from '@/components/star-rating-display';
import { ReviewCard } from '@/components/review-card';
import { mockReviews } from '@/lib/mock-data';

export default function PostDetailPage({ params }: { params: { id: string } }) {
  const { toast } = useToast();
  const post = mockPosts.find(p => p.id === params.id);
  const reviewsForPost = mockReviews.filter(r => r.postId === params.id);

  if (!post) {
    return (
      <div className="text-center py-10">
        <p className="text-xl text-destructive">Post not found.</p>
        <Link href="/" passHref>
          <Button variant="link" className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Button>
        </Link>
      </div>
    );
  }
  
  const user = mockUsers.find(u => u.id === post.userId);
  const userInitials = getInitials(user?.name);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Link Copied!",
      description: "The link to this post has been copied to your clipboard.",
    });
  };
  
  const handleCall = () => {
      toast({
          title: "Feature not available",
          description: "Calling is not yet implemented in this demo."
      })
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 lg:grid lg:grid-cols-3 lg:gap-8 lg:space-y-0">
      <div className="lg:col-span-2 space-y-6">
        <Link href="/" passHref>
          <Button variant="outline" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to All Posts
          </Button>
        </Link>

        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant={post.type === 'offer' ? 'default' : 'secondary'} className="capitalize">{post.type}</Badge>
              {post.category && <Badge variant="outline">{post.category}</Badge>}
            </div>
            <CardTitle className="text-3xl font-headline">{post.title}</CardTitle>
            <CardDescription className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm pt-2">
              <div className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {post.postalCode}</div>
              <div className="flex items-center gap-1"><CalendarDays className="h-4 w-4" /> Posted {format(new Date(post.createdAt), "MMMM d, yyyy")}</div>
              {post.compensation && <div className="flex items-center gap-1"><Tag className="h-4 w-4" /> {post.compensation}</div>}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-video w-full rounded-md overflow-hidden mb-6 bg-muted">
                <Image 
                    src={`https://picsum.photos/seed/${post.id}/800/450`} 
                    alt={post.title}
                    fill={true}
                    objectFit="cover"
                    data-ai-hint={post.category || "community service"}
                />
            </div>
            <p className="text-base leading-relaxed whitespace-pre-wrap">{post.description}</p>
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Reviews for this post</CardTitle>
                <CardDescription>See what others have said.</CardDescription>
            </CardHeader>
            <CardContent>
                {reviewsForPost.length > 0 ? (
                    <div className="space-y-4">
                        {reviewsForPost.map(review => <ReviewCard key={review.id} review={review} />)}
                    </div>
                ): (
                    <p className="text-muted-foreground text-center py-4">No reviews for this post yet.</p>
                )}
            </CardContent>
        </Card>
      </div>

      <aside className="lg:col-span-1 space-y-6">
        <Card className="sticky top-24">
          <CardHeader>
            <CardTitle>Posted By</CardTitle>
          </CardHeader>
          <CardContent>
              {user ? (
                  <Link href={`/profile/${user.id}`} passHref>
                      <div className="flex items-center space-x-4 hover:bg-secondary p-3 rounded-md transition-colors cursor-pointer">
                          <UserAvatar user={user} initials={userInitials} className="h-16 w-16" />
                          <div>
                              <p className="font-semibold text-lg">{user.name}</p>
                              <p className="text-sm text-muted-foreground">{user.postalCode}</p>
                              {typeof user.averageRating === 'number' && <StarRatingDisplay rating={user.averageRating} />}
                          </div>
                      </div>
                  </Link>
              ) : (
                  <p>User information not available.</p>
              )}
          </CardContent>
          <CardFooter className="flex-col gap-2">
              <div className="w-full flex gap-2">
                  <Button className="w-full" onClick={handleCall}>
                      <Phone className="mr-2 h-4 w-4" /> Call
                  </Button>
                  <Button className="w-full" asChild variant="outline">
                    <Link href="/chat">
                      <MessageSquare className="mr-2 h-4 w-4" /> Chat
                    </Link>
                  </Button>
              </div>
               <Button variant="outline" className="w-full" onClick={handleShare}>
                <Share2 className="mr-2 h-4 w-4" /> Share
              </Button>
          </CardFooter>
        </Card>
      </aside>
    </div>
  );
}
