
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { BellRing, CheckCircle, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function NotificationsPage() {
  const mockNotifications = [
    { id: 1, type: "new_offer", title: "Bob offered to help!", message: "Bob B. has offered to help with your 'Grocery Pickup' request.", time: "2 hours ago", read: false, icon: <CheckCircle className="h-5 w-5 text-green-500" /> },
    { id: 2, type: "post_reply", title: "New message on 'Garden Weeding'", message: "Alice W. sent you a message regarding your gardening offer.", time: "5 hours ago", read: true, icon: <BellRing className="h-5 w-5 text-primary" /> },
    { id: 3, type: "system_alert", title: "Profile Verification Pending", message: "Your profile verification is still under review. We'll notify you soon.", time: "1 day ago", read: true, icon: <AlertTriangle className="h-5 w-5 text-yellow-500" /> },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] p-4">
      <Card className="w-full max-w-xl shadow-xl">
        <CardHeader className="text-center">
           <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
            <BellRing className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="font-headline text-3xl">Your Notifications</CardTitle>
          <CardDescription className="text-md">Stay updated with the latest activity on Neighborly.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockNotifications.length > 0 ? (
            mockNotifications.map((notification, index) => (
              <React.Fragment key={notification.id}>
                <div className={`p-4 rounded-lg flex items-start gap-3 ${notification.read ? 'bg-secondary/50' : 'bg-primary/10'}`}>
                  <div className="shrink-0 mt-1">
                    {notification.icon}
                  </div>
                  <div className="flex-grow">
                    <h4 className={`font-semibold ${notification.read ? 'text-muted-foreground' : 'text-foreground'}`}>{notification.title}</h4>
                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                  </div>
                  {!notification.read && (
                    <Button variant="ghost" size="sm" className="text-xs h-auto py-1 px-2" disabled>Mark as read</Button>
                  )}
                </div>
                {index < mockNotifications.length -1 && <Separator />}
              </React.Fragment>
            ))
          ) : (
            <p className="text-muted-foreground text-center py-6">No new notifications right now.</p>
          )}
          
        </CardContent>
        <CardFooter className="flex flex-col items-center text-center gap-2 pt-4 border-t">
           <Button variant="outline" disabled>Manage Notification Settings</Button>
           <p className="text-xs text-muted-foreground">
            Real-time push notifications will be implemented soon.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

