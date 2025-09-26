
"use client"; // Required for state and event handlers

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Users, FileText, ShieldAlert, BarChart3, Eye, Ban, CheckCircle, AlertTriangle } from "lucide-react";
import { mockUsers as initialMockUsers, mockPosts as initialMockPosts } from "@/lib/mock-data";
import Link from "next/link";
import { format } from 'date-fns';
import { UserAvatar } from "@/components/user-avatar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import type { User, Post } from '@/types';

export default function AdminDashboardPage() {
  const [mockUsers, setMockUsers] = useState<User[]>(initialMockUsers.map(u => ({...u, isBannedDemo: false})));
  const [mockPosts, setMockPosts] = useState<Post[]>(initialMockPosts.map(p => ({...p, isModeratedDemo: false})));
  const { toast } = useToast();

  const recentUsers = mockUsers.slice(0, 5);
  const recentPosts = mockPosts.slice(0, 5);
  
  const handleBanUser = (userId: string) => {
    setMockUsers(prevUsers => prevUsers.map(user => 
      user.id === userId ? { ...user, isBannedDemo: true, verified: false } : user
    ));
    toast({
      title: "User Action (Demo)",
      description: `User ${userId} has been marked as 'banned' in this demo. This is a client-side visual change only.`,
      variant: "destructive",
    });
  };

  const handleModeratePost = (postId: string) => {
     setMockPosts(prevPosts => prevPosts.map(post => 
      post.id === postId ? { ...post, isModeratedDemo: true, description: "Content hidden pending review (Demo)." } : post
    ));
    toast({
      title: "Post Action (Demo)",
      description: `Post ${postId} has been marked for moderation in this demo. This is a client-side visual change only.`,
    });
  }

  // Simulate some posts being reported for demo purposes
  const reportedPostsCount = mockPosts.filter(p => !p.isModeratedDemo && p.status === 'open' && (p.id === 'post3' || p.id === 'post7')).length;


  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold font-headline mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">Manage users, content, and platform settings (Demo Functionality).</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockUsers.length}</div>
            <p className="text-xs text-muted-foreground">
              {mockUsers.filter(u=>u.verified && !u.isBannedDemo).length} verified, {mockUsers.filter(u=>u.isBannedDemo).length} banned (demo)
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
            <FileText className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockPosts.length}</div>
            <p className="text-xs text-muted-foreground">
              {mockPosts.filter(p=>p.type === 'request').length} requests, {mockPosts.filter(p=>p.type === 'offer').length} offers
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reported Content</CardTitle>
            <ShieldAlert className="h-5 w-5 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${reportedPostsCount > 0 ? 'text-destructive' : ''}`}>{reportedPostsCount}</div>
            <p className="text-xs text-muted-foreground">{reportedPostsCount > 0 ? 'Require attention' : 'No active reports'}</p>
          </CardContent>
           <CardFooter className="pt-2 pb-0">
             <Button variant="outline" size="xs" className="w-full text-xs" disabled={reportedPostsCount === 0}>View Reports (Demo)</Button>
           </CardFooter>
        </Card>
         <Card className="shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Platform Analytics</CardTitle>
            <BarChart3 className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Coming Soon</div>
            <p className="text-xs text-muted-foreground">Detailed usage statistics</p>
          </CardContent>
        </Card>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Recent Users</CardTitle>
            <CardDescription>Overview of the latest registered users.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">Avatar</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Postal Code</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentUsers.map(user => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <UserAvatar user={user} className="h-8 w-8"/>
                    </TableCell>
                    <TableCell className="font-medium">
                       <Link href={`/profile/${user.id}`} className="hover:underline" passHref>
                        {user.name}
                      </Link>
                    </TableCell>
                    <TableCell>{user.postalCode}</TableCell>
                    <TableCell>
                      {user.isBannedDemo ? (
                         <Badge variant="destructive"><Ban className="h-3 w-3 mr-1"/>Banned (Demo)</Badge>
                      ) : user.verified ? 
                        <Badge variant="default" className="bg-green-500 hover:bg-green-600 text-white"><CheckCircle className="h-3 w-3 mr-1"/>Verified</Badge> : 
                        <Badge variant="secondary">Not Verified</Badge>
                      }
                    </TableCell>
                    <TableCell className="text-right space-x-1">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/profile/${user.id}`}><Eye className="h-3 w-3"/></Link>
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10" disabled={user.isBannedDemo}>
                            <Ban className="h-3 w-3"/>
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Ban User (Demo)</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to ban {user.name}? This action is for demonstration and will only visually update the user's status on this page. It will not persist.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleBanUser(user.id)} className="bg-destructive hover:bg-destructive/90">Confirm Ban</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
           <CardFooter>
            <Button variant="outline" className="w-full" disabled>View All Users (Demo)</Button>
          </CardFooter>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Recent Posts</CardTitle>
            <CardDescription>Latest requests and offers on the platform.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="max-w-[150px] sm:max-w-xs">Title</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentPosts.map(post => (
                  <TableRow key={post.id}>
                    <TableCell className="font-medium truncate max-w-[150px] sm:max-w-xs">
                       <Link href={`/post/${post.id}`} className="hover:underline" passHref>
                        {post.isModeratedDemo ? `[MODERATED] ${post.title}` : post.title}
                       </Link>
                       {post.isModeratedDemo && <p className="text-xs text-muted-foreground">{post.description}</p>}
                    </TableCell>
                    <TableCell><Badge variant={post.type === 'offer' ? 'default' : 'secondary'} className="capitalize">{post.type}</Badge></TableCell>
                    <TableCell>{mockUsers.find(u => u.id === post.userId)?.name || 'N/A'}</TableCell>
                    <TableCell className="text-xs">{format(new Date(post.createdAt), "PP")}</TableCell>
                    <TableCell className="text-right space-x-1">
                       <Button variant="outline" size="sm" asChild>
                        <Link href={`/post/${post.id}`}><Eye className="h-3 w-3"/></Link>
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                           <Button variant="outline" size="sm" className="text-yellow-600 hover:bg-yellow-500/10" disabled={post.isModeratedDemo}>
                            <AlertTriangle className="h-3 w-3"/>
                          </Button>
                        </AlertDialogTrigger>
                         <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Moderate Post (Demo)</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to moderate this post: "{post.title}"? This action is for demonstration and will visually update the post on this page. It will not persist.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleModeratePost(post.id)} className="bg-yellow-500 hover:bg-yellow-600 text-white">Confirm Moderation</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" disabled>View All Posts (Demo)</Button>
          </CardFooter>
        </Card>
      </section>
       <CardFooter className="text-center block pt-6">
           <p className="text-sm text-muted-foreground">
            Full admin functionalities require backend integration. Current actions are for UI demonstration only and do not persist.
          </p>
        </CardFooter>
    </div>
  );
}

    
    