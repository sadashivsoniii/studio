
"use client"; 

import Image from 'next/image';
import { UserAvatar } from "@/components/user-avatar";
import { PostCard } from "@/components/post-card";
import { ReviewCard } from "@/components/review-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockUsers, mockPosts, mockReviews } from "@/lib/mock-data";
import { Mail, MapPin, CheckCircle, Zap, Edit } from "lucide-react";
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { StarRatingDisplay } from '@/components/star-rating-display';
import { Progress } from "@/components/ui/progress";
import type { Post } from '@/types';
import { getInitials } from '@/lib/utils';
import type { User } from '@/types';
import { notFound } from 'next/navigation';
import { useToast } from "@/hooks/use-toast";

export default function UserProfilePage({ params }: { params: { id: string } }) {
  const { toast } = useToast();
  const user = mockUsers.find(u => u.id === params.id);
  
  if (!user) {
    notFound();
  }
  
  const userPosts = mockPosts.filter(post => post.userId === params.id);
  const userReviewsReceived = mockReviews.filter(review => review.revieweeId === params.id);
  const userInitials = getInitials(user?.name);
  const isCurrentUserProfile = user.id === 'user1'; // Mock current user

  const handlePlaceholderClick = () => {
    toast({
      title: "Feature In Progress",
      description: "This is a placeholder for a future feature.",
    });
  }

  return (
    <div className="space-y-8">
      <Card className="overflow-hidden">
         <div className="relative h-40 md:h-48 bg-muted">
            <Image 
              src={`https://picsum.photos/seed/${user.id}-cover/1200/400`} 
              alt={`${user.name}'s cover photo`} 
              layout="fill" 
              objectFit="cover"
              className="object-cover"
              data-ai-hint="abstract landscape"
              priority
            />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/0 to-background/0" />
         </div>

        <div className="relative p-6 pt-0 -mt-16 md:-mt-20 flex flex-col md:flex-row items-center md:items-end md:space-x-6">
            <UserAvatar user={user} initials={userInitials} className="h-32 w-32 md:h-40 md:w-40 border-4 border-background" />
            <div className="flex-1 mt-4 md:mt-0 text-center md:text-left">
              <div className='md:mb-4'>
                <CardTitle className="text-3xl font-bold font-headline">{user.name}</CardTitle>
                <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground mt-2">
                  <MapPin className="h-4 w-4" /> 
                  <span>{user.postalCode}</span>
                  {user.verified && 
                    <>
                      <span className="mx-1">&bull;</span>
                      <Badge variant="success">
                        <CheckCircle className="h-3.5 w-3.5 mr-1" />
                        Verified
                      </Badge>
                    </>
                  }
                </div>
                 <div className="flex items-center justify-center md:justify-start gap-4 mt-2">
                    {typeof user.averageRating === 'number' && (
                        <div className="flex items-center gap-1.5">
                            <StarRatingDisplay rating={user.averageRating} />
                            <span className="text-sm text-muted-foreground">({user.reviewCount || 0} reviews)</span>
                        </div>
                    )}
                </div>
              </div>
            </div>
            <div className="flex gap-2 pt-4 md:pt-0">
             {isCurrentUserProfile ? (
                 <Button onClick={handlePlaceholderClick}>
                    <Edit className="mr-2 h-4 w-4"/>Edit Profile
                </Button>
             ) : (
                <Button asChild>
                    <Link href="/chat">
                        <Mail className="mr-2 h-4 w-4"/>Message
                    </Link>
                </Button>
             )}
            </div>
        </div>

        <CardContent>
           {user.bio && <p className="text-center md:text-left text-muted-foreground max-w-prose mt-2">{user.bio}</p>}
           <div className="flex items-center justify-center md:justify-start gap-4 mt-4">
               {typeof user.completionRate === 'number' && (
                <div className="flex items-center gap-1 text-sm">
                  <Zap className="h-4 w-4 text-primary" />
                  <span className="font-semibold text-foreground">{(user.completionRate * 100).toFixed(0)}%</span>
                  <span className="text-muted-foreground">Completion Rate</span>
                </div>
              )}
           </div>
        </CardContent>
      </Card>
      
      <Tabs defaultValue="activity" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="activity">Activity ({userPosts.length})</TabsTrigger>
          <TabsTrigger value="reviews">Reviews ({userReviewsReceived.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="activity" className="mt-6">
           <h3 className="text-xl font-semibold mb-4">Recent Posts</h3>
            {userPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {userPosts.map(post => <PostCard key={post.id} post={post} />)}
                </div>
            ) : (
                <p className="text-muted-foreground text-center py-8">This user has no posts yet.</p>
            )}
        </TabsContent>
        <TabsContent value="reviews" className="mt-6">
          <h3 className="text-xl font-semibold mb-4">Feedback Received</h3>
           {userReviewsReceived.length > 0 ? (
            <div className="space-y-4">
                {userReviewsReceived.map(review => <ReviewCard key={review.id} review={review} />)}
            </div>
           ) : (
             <p className="text-muted-foreground text-center py-8">This user has no reviews yet.</p>
           )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
