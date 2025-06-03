
"use client"; // Added "use client" for onClick handlers

import { use } from 'react';
import Image from 'next/image';
import { UserAvatar } from "@/components/user-avatar";
import { PostCard } from "@/components/post-card";
import { ReviewCard } from "@/components/review-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { mockUsers, mockPosts, mockReviews } from "@/lib/mock-data";
import { Mail, MapPin, CheckCircle, Zap, Star, Download } from "lucide-react";
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { StarRatingDisplay } from '@/components/star-rating-display';
import { Progress } from "@/components/ui/progress";
import type { Post } from '@/types';

export default function UserProfilePage({ params: paramsProp }: { params: { id: string } }) {
  // Unwrap the params promise as suggested by Next.js console warning
  const params = use(paramsProp);
  const user = mockUsers.find(u => u.id === params.id);

  if (!user) {
    return (
      <div className="text-center py-10">
        <p className="text-xl text-destructive">User not found.</p>
      </div>
    );
  }

  const userPosts = mockPosts.filter(post => post.userId === user.id);
  const userReviewsReceived = mockReviews.filter(review => review.revieweeId === user.id);

  const handleDownloadHistory = () => {
    const userPostsHistory = mockPosts.filter(p => p.userId === user?.id);
    const dataStr = JSON.stringify(userPostsHistory, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

    const exportFileDefaultName = `${user?.name?.replace(/\s+/g, '_').toLowerCase() || 'user'}_post_history.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <Card className="shadow-lg overflow-hidden">
        <div className="relative h-36 sm:h-48 bg-gradient-to-r from-primary/30 to-accent/30">
          <Image 
            src={`https://placehold.co/1200x300.png`}
            alt={`${user.name}'s cover photo`}
            fill
            className="object-cover"
            data-ai-hint="abstract background"
            priority
          />
          <div className="absolute bottom-0 left-4 sm:left-6 transform translate-y-1/2">
            <UserAvatar user={user} className="h-24 w-24 sm:h-32 sm:w-32 border-4 border-card shadow-md" />
          </div>
        </div>
        
        <CardHeader className="pt-16 sm:pt-20 pb-4 px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 md:gap-4">
            <div>
              <CardTitle className="text-2xl sm:text-3xl font-bold font-headline mb-1">{user.name}</CardTitle>
              <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-muted-foreground text-sm mb-2">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" /> 
                  <span>{user.postalCode}</span>
                </div>
                {user.verified && (
                  <>
                    <span className="hidden sm:inline">&bull;</span>
                    <Badge variant="default" className="bg-green-500 hover:bg-green-600 text-xs text-white">
                      <CheckCircle className="h-3.5 w-3.5 mr-1.5" />
                      Verified User
                    </Badge>
                  </>
                )}
              </div>
              {user.averageRating !== undefined && user.reviewCount !== undefined && user.reviewCount > 0 && (
                <div className="flex items-center gap-2 mt-1 mb-2">
                  <StarRatingDisplay rating={user.averageRating} size="sm" showText />
                  <span className="text-xs text-muted-foreground">({user.reviewCount} {user.reviewCount === 1 ? "review" : "reviews"})</span>
                </div>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
              <Button variant="outline" disabled className="w-full md:w-auto shrink-0"> 
                <Mail className="mr-2 h-4 w-4"/>Message {user.name.split(' ')[0]}
              </Button>
              <Button variant="outline" onClick={handleDownloadHistory} className="w-full md:w-auto shrink-0">
                <Download className="mr-2 h-4 w-4" />
                Download History
              </Button>
            </div>
          </div>
          {user.bio && <p className="text-muted-foreground mt-2 text-sm sm:text-base">{user.bio}</p>}
        </CardHeader>

        <CardContent className="px-4 sm:px-6">
          {typeof user.completionRate === 'number' && (
            <div className="mb-6 p-3 bg-secondary/50 rounded-md">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center text-sm font-medium">
                    <Zap className="h-5 w-5 text-primary mr-2" />
                    <span>Task Completion Rate:</span>
                </div>
                <span className="text-primary font-semibold">{(user.completionRate * 100).toFixed(0)}%</span>
              </div>
              <Progress value={user.completionRate * 100} className="h-2 bg-primary/30 [&>div]:bg-primary" />
              <p className="text-xs text-muted-foreground mt-1">Based on successfully completed tasks.</p>
            </div>
          )}
          
          <Tabs defaultValue="activity" className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3">
              <TabsTrigger value="activity">Activity ({userPosts.length})</TabsTrigger>
              <TabsTrigger value="reviews">Reviews ({userReviewsReceived.length})</TabsTrigger>
              <TabsTrigger value="about" className="hidden sm:inline-flex">About</TabsTrigger>
            </TabsList>
            <TabsContent value="activity" className="mt-6">
              <h3 className="text-xl font-semibold font-headline mb-4">Recent Posts</h3>
              {userPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  {userPosts.map(post => <PostCard key={post.id} post={post} />)}
                </div>
              ) : (
                <p className="text-muted-foreground py-4 text-center">This user has no posts yet.</p>
              )}
            </TabsContent>
            <TabsContent value="reviews" className="mt-6">
              <h3 className="text-xl font-semibold font-headline mb-4">Feedback Received</h3>
              {userReviewsReceived.length > 0 ? (
                <div className="space-y-4">
                  {userReviewsReceived.map(review => <ReviewCard key={review.id} review={review} />)}
                </div>
              ) : (
                <p className="text-muted-foreground py-4 text-center">This user has no reviews yet.</p>
              )}
            </TabsContent>
            <TabsContent value="about" className="mt-6 sm:block">
                <h3 className="text-xl font-semibold font-headline mb-4">More About {user.name.split(' ')[0]}</h3>
                <Card className="bg-secondary/50 p-4">
                    <CardDescription className="whitespace-pre-line">
                        {user.bio || "No additional information provided."}
                    </CardDescription>
                </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
