
import Link from 'next/link';
import Image from 'next/image';
import { UserAvatar } from "@/components/user-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { mockPosts, mockUsers } from "@/lib/mock-data";
import { ArrowLeft, CalendarDays, Share2, MapPin, MessageSquare, UserCircle } from "lucide-react";
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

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

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Link Copied!",
      description: "The link to this post has been copied to your clipboard.",
    });
  };

  const handleContact = () => {
    toast({
      title: "Navigating to Chat",
      description: "You will be redirected to your chat with this user.",
    });
    // In a real app, you would router.push('/chat/[conversationId]')
  };


  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link href="/" passHref className="inline-block">
        <Button variant="outline" className="flex items-center">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to All Posts
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="shadow-xl rounded-xl">
            <CardHeader className="p-5 sm:p-6">
              <div className="flex justify-between items-start">
                  <div>
                    <Badge variant={post.type === 'offer' ? 'default' : 'secondary'} className="capitalize w-fit mb-3 text-sm py-1 px-3">
                      {post.type}
                    </Badge>
                    <CardTitle className="font-headline text-3xl sm:text-4xl">{post.title}</CardTitle>
                  </div>
                   <Button variant="outline" size="icon" className="shrink-0" onClick={handleShare}>
                      <Share2 className="h-5 w-5" />
                      <span className="sr-only">Share Post</span>
                  </Button>
              </div>
               <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground pt-2">
                <div className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /><span>{post.postalCode}</span></div>
                <span className="hidden sm:inline">&bull;</span>
                <div className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4" /><span>Posted {format(new Date(post.createdAt), "MMMM d, yyyy")}</span></div>
              </div>
            </CardHeader>
            <CardContent className="p-5 sm:p-6 space-y-6">
              <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-muted">
                 <Image 
                    src={`https://picsum.photos/seed/${post.id}/800/450`}
                    alt={post.title} 
                    fill
                    className="object-cover"
                    data-ai-hint={post.category || "community service"}
                    priority
                 />
              </div>

              <div>
                <h3 className="font-headline text-lg font-semibold mb-2">Description</h3>
                <p className="text-base leading-relaxed whitespace-pre-line">{post.description}</p>
              </div>
              
              <Separator />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {post.category && (
                  <div>
                    <h3 className="font-semibold text-sm mb-2 text-muted-foreground">Category</h3>
                    <Badge variant="outline" className="text-base py-1 px-3">{post.category}</Badge>
                  </div>
                )}
                 {post.compensation && (
                  <div>
                    <h3 className="font-semibold text-sm mb-2 text-muted-foreground">Compensation</h3>
                    <p className="font-semibold text-base">{post.compensation}</p>
                  </div>
                )}
                 {post.status && (
                  <div>
                    <h3 className="font-semibold text-sm mb-2 text-muted-foreground">Status</h3>
                    <Badge variant="outline" className="capitalize bg-accent/20 text-accent-foreground text-base py-1 px-3">{post.status}</Badge>
                  </div>
                )}
                 {post.scheduledTime && (
                  <div>
                    <h3 className="font-semibold text-sm mb-2 text-muted-foreground">Scheduled Time</h3>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <CalendarDays className="h-4 w-4 mr-2" />
                      {format(new Date(post.scheduledTime), "MMMM d, yyyy 'at' h:mm a")}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1 space-y-6">
            <Card className="shadow-lg rounded-xl">
               <CardHeader>
                <CardTitle className="font-headline text-xl">Posted By</CardTitle>
              </CardHeader>
              <CardContent>
                {user ? (
                  <Link href={`/profile/${user.id}`} passHref>
                    <div className="flex items-center space-x-4 p-3 rounded-md hover:bg-secondary transition-colors cursor-pointer -m-3">
                      <UserAvatar user={user} className="h-16 w-16" />
                      <div>
                        <p className="font-semibold text-lg">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.postalCode}</p>
                      </div>
                    </div>
                  </Link>
                ) : (
                  <p className="text-muted-foreground">User information not available.</p>
                )}
              </CardContent>
              <CardFooter>
                 <Button className="w-full" size="lg" onClick={handleContact} asChild>
                   <Link href="/chat">
                      <MessageSquare className="mr-2 h-5 w-5" />
                      Contact {user?.name?.split(' ')[0] || 'Poster'}
                   </Link>
                </Button>
              </CardFooter>
            </Card>
        </div>
      </div>
    </div>
  );
}
