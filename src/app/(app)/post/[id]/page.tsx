
import Link from 'next/link';
import Image from 'next/image';
import { UserAvatar } from "@/components/user-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { mockPosts, mockUsers } from "@/lib/mock-data";
import { ArrowLeft, CalendarDays, Share2, MapPin, MessageSquare } from "lucide-react";
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { getInitials } from '@/lib/utils';
import { StarRatingDisplay } from '@/components/star-rating-display';

export default function PostDetailPage({ params }: { params: { id: string } }) {
  const { toast } = useToast();
  const post = mockPosts.find(p => p.id === params.id);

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

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link href="/" passHref>
        <Button variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to All Posts
        </Button>
      </Link>

      <Card>
        <CardHeader>
          <Badge variant={post.type === 'offer' ? 'default' : 'secondary'} className="w-fit mb-2 capitalize">{post.type}</Badge>
          <CardTitle className="text-3xl font-headline">{post.title}</CardTitle>
          <CardDescription className="flex items-center gap-4 text-sm pt-2">
            <div className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {post.postalCode}</div>
            <div className="flex items-center gap-1"><CalendarDays className="h-4 w-4" /> Posted {format(new Date(post.createdAt), "MMMM d, yyyy")}</div>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative aspect-video w-full rounded-md overflow-hidden mb-6 bg-muted">
              <Image 
                  src={`https://picsum.photos/seed/${post.id}/800/450`} 
                  alt={post.title}
                  layout="fill"
                  objectFit="cover"
                  data-ai-hint={post.category || "community service"}
              />
          </div>
          <p className="text-base leading-relaxed">{post.description}</p>
          <Separator className="my-6" />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold mb-2">Category</h3>
              <Badge variant="outline">{post.category}</Badge>
            </div>
            {post.compensation && (
                <div>
                    <h3 className="font-semibold mb-2">Compensation</h3>
                    <p>{post.compensation}</p>
                </div>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex justify-between items-center">
            <Button variant="outline" onClick={handleShare}>
              <Share2 className="mr-2 h-4 w-4" /> Share
            </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Posted By</CardTitle>
        </CardHeader>
        <CardContent>
            {user ? (
                 <Link href={`/profile/${user.id}`} passHref>
                    <div className="flex items-center space-x-4 hover:bg-secondary p-2 rounded-md transition-colors cursor-pointer">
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
        <CardFooter>
            <Button className="w-full" asChild>
              <Link href="/chat">
                <MessageSquare className="mr-2 h-4 w-4" /> Contact {user?.name?.split(' ')[0] || 'User'}
              </Link>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
