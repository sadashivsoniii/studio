
"use client"; 

import Image from 'next/image';
import { UserAvatar } from "@/components/user-avatar";
import { PostCard } from "@/components/post-card";
import { ReviewCard } from "@/components/review-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockUsers, mockPosts, mockReviews } from "@/lib/mock-data";
import { Mail, MapPin, CheckCircle, Zap } from "lucide-react";
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { StarRatingDisplay } from '@/components/star-rating-display';
import { Progress } from "@/components/ui/progress";
import type { Post } from '@/types';
import { getInitials } from '@/lib/utils';
import { useAuth } from '@/contexts/auth-context';
import { useEffect, useState } from 'react';
import type { User } from '@/types';

export default function UserProfilePage({ params }: { params: { id: string } }) {
  const { user: currentUser } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [userReviewsReceived, setUserReviewsReceived] = useState<typeof mockReviews>([]);

  useEffect(() => {
    // In a real app, you would fetch this user's data from your database using the ID from the URL.
    // For this demo, we find the user from mock data.
    const foundUser = mockUsers.find(u => u.id === params.id);
    if(foundUser) {
      setUser(foundUser);
      setUserPosts(mockPosts.filter(post => post.userId === foundUser.id));
      setUserReviewsReceived(mockReviews.filter(review => review.revieweeId === foundUser.id));
    } else {
        // If user not in mock data (e.g. new Firebase user), create a temporary profile object
        if (currentUser && currentUser.id === params.id) {
            setUser(currentUser);
        }
    }
  }, [params.id, currentUser]);


  if (!user) {
    return (
      <div className="text-center py-10">
        <p className="text-xl text-destructive">User not found.</p>
      </div>
    );
  }

  const userInitials = getInitials(user?.name);
  const isCurrentUserProfile = currentUser?.id === user.id;

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader className="text-center items-center space-y-4">
          <UserAvatar user={user} initials={userInitials} className="h-32 w-32" />
          <div>
            <CardTitle className="text-3xl font-bold font-headline">{user.name}</CardTitle>
            <div className="flex items-center justify-center gap-2 text-muted-foreground mt-2">
              <MapPin className="h-4 w-4" /> 
              <span>{user.postalCode}</span>
              {user.verified && 
                <>
                  <span className="mx-1">&bull;</span>
                  <Badge variant="default" className="bg-green-500 hover:bg-green-600">
                    <CheckCircle className="h-3.5 w-3.5 mr-1" />
                    Verified
                  </Badge>
                </>
              }
            </div>
          </div>
          {user.bio && <p className="text-center text-muted-foreground max-w-prose">{user.bio}</p>}
           <div className="flex items-center gap-2">
            {typeof user.averageRating === 'number' && (
              <StarRatingDisplay rating={user.averageRating} />
            )}
            <span className="text-sm text-muted-foreground">({user.reviewCount || 0} reviews)</span>
          </div>
          <div className="flex gap-2 pt-2">
            <Button asChild>
                <Link href="/chat">
                    <Mail className="mr-2 h-4 w-4"/>Message
                </Link>
            </Button>
            {/* Add other actions like 'Follow' or 'Report' here */}
          </div>
        </CardHeader>
        <CardContent>
          {typeof user.completionRate === 'number' && (
             <div className="my-4">
                <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-muted-foreground flex items-center"><Zap className="h-4 w-4 mr-1"/>Task Completion</span>
                    <span className="text-sm font-semibold text-primary">{(user.completionRate * 100).toFixed(0)}%</span>
                </div>
                <Progress value={user.completionRate * 100} className="h-2" />
             </div>
          )}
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
