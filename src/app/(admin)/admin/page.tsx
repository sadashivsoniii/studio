
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Users, FileText, ShieldAlert, BarChart3, Eye, Ban, CheckCircle } from "lucide-react";
import { mockUsers, mockPosts } from "@/lib/mock-data";
import Link from "next/link";
import { format } from 'date-fns';
import { UserAvatar } from "@/components/user-avatar";

export default function AdminDashboardPage() {
  const recentUsers = mockUsers.slice(0, 5);
  const recentPosts = mockPosts.slice(0, 5);
  const reportedPostsCount = mockPosts.filter(p => p.status === 'open' && Math.random() < 0.1).length; // Mocking some "reported" posts

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold font-headline mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">Manage users, content, and platform settings.</p>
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
              {mockUsers.filter(u=>u.verified).length} verified, {mockUsers.length - mockUsers.filter(u=>u.verified).length} unverified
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
                      {user.verified ? 
                        <Badge variant="default" className="bg-green-500 hover:bg-green-600 text-white"><CheckCircle className="h-3 w-3 mr-1"/>Verified</Badge> : 
                        <Badge variant="secondary">Not Verified</Badge>
                      }
                    </TableCell>
                    <TableCell className="text-right space-x-1">
                      <Button variant="outline" size="sm" asChild disabled>
                        <Link href={`/profile/${user.id}`}><Eye className="h-3 w-3"/></Link>
                      </Button>
                      <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10" disabled>
                        <Ban className="h-3 w-3"/>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
           <CardFooter>
            <Button variant="outline" className="w-full" disabled>View All Users</Button>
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
                        {post.title}
                       </Link>
                    </TableCell>
                    <TableCell><Badge variant={post.type === 'offer' ? 'default' : 'secondary'} className="capitalize">{post.type}</Badge></TableCell>
                    <TableCell>{post.user?.name || 'N/A'}</TableCell>
                    <TableCell className="text-xs">{format(new Date(post.createdAt), "PP")}</TableCell>
                    <TableCell className="text-right space-x-1">
                       <Button variant="outline" size="sm" asChild disabled>
                        <Link href={`/post/${post.id}`}><Eye className="h-3 w-3"/></Link>
                      </Button>
                       <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10" disabled>
                        <Ban className="h-3 w-3"/>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" disabled>View All Posts</Button>
          </CardFooter>
        </Card>
      </section>
       <CardFooter className="text-center block pt-6">
           <p className="text-sm text-muted-foreground">
            Full admin functionalities including content moderation, user management, and analytics are planned for future development.
          </p>
        </CardFooter>
    </div>
  );
}
