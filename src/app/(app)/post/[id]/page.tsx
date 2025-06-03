
import Link from 'next/link';
import Image from 'next/image';
import { UserAvatar } from "@/components/user-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { mockPosts, mockUsers } from "@/lib/mock-data";
import { ArrowLeft, CalendarDays, Mail, MapPin, MessageSquare, UserCircle } from "lucide-react";
import { format } from 'date-fns';

export default function PostDetailPage({ params }: { params: { id: string } }) {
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

  return (
    <div className="max-w-3xl mx-auto">
      <Link href="/" passHref className="mb-6 inline-block">
        <Button variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to All Posts
        </Button>
      </Link>

      <Card className="shadow-xl">
        <CardHeader>
          <Badge variant={post.type === 'offer' ? 'default' : 'secondary'} className="capitalize w-fit mb-2">
            {post.type}
          </Badge>
          <CardTitle className="font-headline text-2xl sm:text-3xl">{post.title}</CardTitle>
          <div className="flex flex-wrap items-center space-x-2 text-sm text-muted-foreground pt-1">
            <MapPin className="h-4 w-4" />
            <span>{post.postalCode}</span>
            <span className="mx-1 hidden sm:inline">&bull;</span>
            <CalendarDays className="h-4 w-4 mt-1 sm:mt-0" />
            <span className="mt-1 sm:mt-0">Posted on {format(new Date(post.createdAt), "MMMM d, yyyy")}</span>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="relative h-48 sm:h-64 w-full rounded-lg overflow-hidden bg-muted">
             <Image 
                src={`https://placehold.co/800x400.png`} 
                alt={post.title} 
                layout="fill"
                objectFit="cover"
                data-ai-hint={post.category || "community service"}
                priority // Added priority for LCP
             />
          </div>

          <p className="text-base leading-relaxed whitespace-pre-line">{post.description}</p>
          
          {post.category && (
            <div>
              <h3 className="font-semibold text-sm mb-1">Category:</h3>
              <Badge variant="outline">{post.category}</Badge>
            </div>
          )}

          {post.status && (
            <div>
              <h3 className="font-semibold text-sm mb-1">Status:</h3>
              <Badge variant="outline" className="capitalize bg-accent/20 text-accent-foreground">{post.status}</Badge>
            </div>
          )}

           {post.scheduledTime && (
            <div>
              <h3 className="font-semibold text-sm mb-1">Scheduled Time:</h3>
              <p className="text-sm text-muted-foreground flex items-center">
                <CalendarDays className="h-4 w-4 mr-2" />
                {format(new Date(post.scheduledTime), "MMMM d, yyyy 'at' h:mm a")}
              </p>
            </div>
          )}
          
          <Separator />

          <div>
            <h3 className="font-headline text-xl mb-3">Posted By</h3>
            {user ? (
              <Link href={`/profile/${user.id}`} passHref>
                <div className="flex items-center space-x-3 p-3 rounded-md hover:bg-secondary transition-colors cursor-pointer">
                  <UserAvatar user={user} className="h-12 w-12" />
                  <div>
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.postalCode}</p>
                  </div>
                </div>
              </Link>
            ) : (
              <p className="text-muted-foreground">User information not available.</p>
            )}
          </div>
        </CardContent>
        <CardFooter className="border-t pt-4">
          <Button className="w-full" size="lg" disabled>
            <MessageSquare className="mr-2 h-5 w-5" />
            Contact {user?.name?.split(' ')[0] || 'Poster'} (Chat Coming Soon)
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
