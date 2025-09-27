
"use client"; 

import Image from 'next/image';
import { UserAvatar } from "@/components/user-avatar";
import { PostCard } from "@/components/post-card";
import { ReviewCard } from "@/components/review-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockUsers, mockPosts, mockReviews } from "@/lib/mock-data";
import { Mail, MapPin, CheckCircle, Zap, Star, Download, Edit3, Camera } from "lucide-react";
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { StarRatingDisplay } from '@/components/star-rating-display';
import { Progress } from "@/components/ui/progress";
import type { Post } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { getInitials } from '@/lib/utils';
import { useAuth } from '@/contexts/auth-context';
import { useEffect, useState } from 'react';
import type { User } from '@/types';

export default function UserProfilePage({ params }: { params: { id: string } }) {
  const { toast } = useToast();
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

  const handleDownloadHistory = () => {
    const userPostsHistory = mockPosts.filter(p => p.userId === user?.id);
    const dataStr = JSON.stringify(userPostsHistory, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `${user?.name?.replace(/\s+/g, '_').toLowerCase() || 'user'}_post_history.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    toast({
        title: "History Downloaded",
        description: "Your post history has been saved as a JSON file.",
    })
  };

  const handlePlaceholderClick = (feature: string) => {
    toast({
      title: "Demonstration Feature",
      description: `${feature} is a placeholder. A backend implementation is required for this to work.`,
    })
  };

  const isCurrentUserProfile = currentUser?.id === user.id;
  const userInitials = getInitials(user?.name);

  return (
    <div className="space-y-6 sm:space-y-8">
      <Card className="shadow-xl overflow-hidden rounded-xl border-border/60">
        <div className="relative h-48 sm:h-60 bg-gradient-to-br from-primary/30 via-accent/20 to-secondary/30">
          <Image 
            src={`https://picsum.photos/seed/${user.id}/1200/300`}
            alt={`${user.name}'s cover photo`}
            fill
            className="object-cover"
            data-ai-hint="abstract pattern"
            priority
          />
          {isCurrentUserProfile && (
            <Button variant="outline" size="sm" className="absolute top-4 right-4 bg-background/70 hover:bg-background text-xs shadow-md" onClick={() => handlePlaceholderClick("Changing cover photo")}>
              <Camera className="mr-1.5 h-3.5 w-3.5" /> Change Cover
            </Button>
          )}
          <div className="absolute bottom-0 left-4 sm:left-6 transform translate-y-1/2">
            <div className="relative group">
              <UserAvatar user={user} initials={userInitials} className="h-28 w-28 sm:h-36 sm:w-36 border-[6px] border-card shadow-lg" />
              {isCurrentUserProfile && (
                <Button variant="outline" size="icon" className="absolute bottom-1 right-1 h-8 w-8 rounded-full bg-background/80 hover:bg-background shadow-md opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handlePlaceholderClick("Changing the avatar")}>
                  <Camera className="h-4 w-4" />
                  <span className="sr-only">Change Avatar</span>
                </Button>
              )}
            </div>
          </div>
        </div>
        
        <CardHeader className="pt-20 sm:pt-24 pb-6 px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 md:gap-4">
            <div>
              <CardTitle className="text-3xl sm:text-4xl font-bold font-headline mb-1">{user.name}</CardTitle>
              <div className="flex items-center flex-wrap gap-x-4 gap-y-1 text-muted-foreground text-sm mb-2">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1.5 text-primary" /> 
                  <span>{user.postalCode}</span>
                </div>
                {user.verified && (
                  <>
                    <span className="hidden sm:inline">&bull;</span>
                    <Badge variant="default" className="bg-green-500 hover:bg-green-600 text-xs text-white shadow-sm">
                      <CheckCircle className="h-3.5 w-3.5 mr-1.5" />
                      Verified User
                    </Badge>
                  </>
                )}
              </div>
              {user.averageRating !== undefined && user.reviewCount !== undefined && user.reviewCount > 0 && (
                <div className="flex items-center gap-2 mt-1.5 mb-3">
                  <StarRatingDisplay rating={user.averageRating} size="md" showText />
                  <span className="text-xs text-muted-foreground">({user.reviewCount} {user.reviewCount === 1 ? "review" : "reviews"})</span>
                </div>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
              {isCurrentUserProfile ? (
                 <Button variant="outline" className="w-full md:w-auto shrink-0 shadow-sm" onClick={() => handlePlaceholderClick("Editing the profile requires a backend to save changes.")}>
                   <Edit3 className="mr-2 h-4 w-4" /> Edit Profile
                 </Button>
              ) : (
                <Button variant="outline" className="w-full md:w-auto shrink-0 shadow-sm" asChild> 
                  <Link href="/chat">
                    <Mail className="mr-2 h-4 w-4"/>Message {user.name.split(' ')[0]}
                  </Link>
                </Button>
              )}
              {isCurrentUserProfile && (
                <Button variant="outline" onClick={handleDownloadHistory} className="w-full md:w-auto shrink-0 shadow-sm">
                    <Download className="mr-2 h-4 w-4" />
                    Download History
                </Button>
              )}
            </div>
          </div>
          {user.bio && <CardDescription className="text-muted-foreground mt-3 text-sm sm:text-base bg-secondary/30 p-3 rounded-md">{user.bio}</CardDescription>}
        </CardHeader>

        <CardContent className="px-4 sm:px-6 pb-6">
          {typeof user.completionRate === 'number' && (
            <div className="mb-6 p-4 bg-card rounded-lg shadow-sm border border-border/50">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center text-sm font-medium">
                    <Zap className="h-5 w-5 text-primary mr-2" />
                    <span className="font-headline">Task Completion Rate:</span>
                </div>
                <span className="text-primary font-semibold text-lg">{(user.completionRate * 100).toFixed(0)}%</span>
              </div>
              <Progress value={user.completionRate * 100} className="h-2.5 bg-primary/20 [&>div]:bg-gradient-to-r [&>div]:from-primary/70 [&>div]:to-primary" />
              <p className="text-xs text-muted-foreground mt-1.5">Based on successfully completed tasks.</p>
            </div>
          )}
          
          <Tabs defaultValue="activity" className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 bg-muted/70 p-1 rounded-lg shadow-inner">
              <TabsTrigger value="activity" className="data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-md">Activity ({userPosts.length})</TabsTrigger>
              <TabsTrigger value="reviews" className="data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-md">Reviews ({userReviewsReceived.length})</TabsTrigger>
              <TabsTrigger value="about" className="hidden sm:inline-flex data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-md">About</TabsTrigger>
            </TabsList>
            <TabsContent value="activity" className="mt-6">
              <h3 className="text-xl font-semibold font-headline mb-4">Recent Posts by {user.name.split(' ')[0]}</h3>
              {userPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  {userPosts.map(post => <PostCard key={post.id} post={post} />)}
                </div>
              ) : (
                <div className="text-center py-8 bg-card rounded-lg shadow-sm border border-border/50">
                    <p className="text-muted-foreground">This user has no posts yet.</p>
                </div>
              )}
            </TabsContent>
            <TabsContent value="reviews" className="mt-6">
              <h3 className="text-xl font-semibold font-headline mb-4">Feedback Received by {user.name.split(' ')[0]}</h3>
              {userReviewsReceived.length > 0 ? (
                <div className="space-y-4">
                  {userReviewsReceived.map(review => <ReviewCard key={review.id} review={review} />)}
                </div>
              ) : (
                 <div className="text-center py-8 bg-card rounded-lg shadow-sm border border-border/50">
                    <Star className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground">This user has no reviews yet.</p>
                </div>
              )}
            </TabsContent>
            <TabsContent value="about" className="mt-6 sm:block">
                <h3 className="text-xl font-semibold font-headline mb-4">More About {user.name.split(' ')[0]}</h3>
                <Card className="bg-secondary/30 p-4 sm:p-6 rounded-lg shadow-sm">
                    <CardDescription className="whitespace-pre-line text-base leading-relaxed">
                        {user.bio || "No additional information provided by the user."}
                    </CardDescription>
                </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
