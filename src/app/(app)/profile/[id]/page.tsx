
import Image from 'next/image';
import { UserAvatar } from "@/components/user-avatar";
import { PostCard } from "@/components/post-card";
import { ReviewCard } from "@/components/review-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { mockUsers, mockPosts, mockReviews } from "@/lib/mock-data";
import { Mail, MapPin, CheckCircle, Zap } from "lucide-react";
import { Button } from '@/components/ui/button';
import Link from 'next/link'; // Added Link for consistency

export default function UserProfilePage({ params }: { params: { id: string } }) {
  const user = mockUsers.find(u => u.id === params.id);

  if (!user) {
    return (
      <div className="text-center py-10">
        <p className="text-xl text-destructive">User not found.</p>
      </div>
    );
  }

  const userPosts = mockPosts.filter(post => post.userId === user.id);
  const userReviews = mockReviews.filter(review => review.revieweeId === user.id);

  return (
    <div className="space-y-8">
      <Card className="shadow-lg overflow-hidden">
        <div className="relative h-36 sm:h-48 bg-gradient-to-r from-primary/30 to-accent/30">
          <Image 
            src={`https://placehold.co/1200x300.png`}
            alt={`${user.name}'s cover photo`}
            layout="fill"
            objectFit="cover"
            data-ai-hint="abstract background"
            priority // Added priority for LCP
          />
          <div className="absolute bottom-0 left-0 p-4 sm:p-6 transform translate-y-1/2">
            <UserAvatar user={user} className="h-24 w-24 sm:h-32 sm:w-32 border-4 border-card shadow-md" />
          </div>
        </div>
        
        <CardHeader className="pt-16 sm:pt-20 pb-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <CardTitle className="text-2xl sm:text-3xl font-bold font-headline mb-1">{user.name}</CardTitle>
              <div className="flex items-center flex-wrap space-x-2 text-muted-foreground text-sm mb-2">
                <MapPin className="h-4 w-4" /> 
                <span>{user.postalCode}</span>
                {user.verified && (
                  <>
                    <span className="mx-1">&bull;</span>
                    <CheckCircle className="h-4 w-4 text-accent" />
                    <span>Verified</span>
                  </>
                )}
              </div>
            </div>
            <Button variant="outline" disabled className="w-full md:w-auto"> 
              <Mail className="mr-2 h-4 w-4"/>Message {user.name.split(' ')[0]}
            </Button>
          </div>
          {user.bio && <p className="text-muted-foreground mt-2 text-sm sm:text-base">{user.bio}</p>}
        </CardHeader>

        <CardContent>
          {user.completionRate && (
            <div className="flex items-center space-x-2 text-sm mb-4 p-3 bg-secondary rounded-md">
              <Zap className="h-5 w-5 text-primary" />
              <span className="font-medium">Completion Rate:</span>
              <span className="text-primary font-semibold">{(user.completionRate * 100).toFixed(0)}%</span>
            </div>
          )}
          
          <Tabs defaultValue="activity" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-3">
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="reviews">Reviews ({userReviews.length})</TabsTrigger>
              <TabsTrigger value="about" className="hidden md:inline-flex">About</TabsTrigger>
            </TabsList>
            <TabsContent value="activity" className="mt-6">
              <h3 className="text-xl font-semibold font-headline mb-4">Recent Posts</h3>
              {userPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {userPosts.map(post => <PostCard key={post.id} post={post} />)}
                </div>
              ) : (
                <p className="text-muted-foreground">This user has no posts yet.</p>
              )}
            </TabsContent>
            <TabsContent value="reviews" className="mt-6">
              <h3 className="text-xl font-semibold font-headline mb-4">Feedback</h3>
              {userReviews.length > 0 ? (
                <div className="space-y-4">
                  {userReviews.map(review => <ReviewCard key={review.id} review={review} />)}
                </div>
              ) : (
                <p className="text-muted-foreground">This user has no reviews yet.</p>
              )}
            </TabsContent>
            <TabsContent value="about" className="mt-6 md:block"> {/* Simpler hidden md:block */}
                <h3 className="text-xl font-semibold font-headline mb-4">More About {user.name.split(' ')[0]}</h3>
                <p className="text-muted-foreground whitespace-pre-line">{user.bio || "No additional information provided."}</p>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
