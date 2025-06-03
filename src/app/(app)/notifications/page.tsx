
"use client"; // For state and event handlers

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { BellRing, CheckCircle, AlertTriangle, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface Notification {
  id: number;
  type: "new_offer" | "post_reply" | "system_alert" | "new_request_nearby";
  title: string;
  message: string;
  time: string;
  read: boolean;
  icon: JSX.Element;
  link?: string;
}

const initialNotifications: Notification[] = [
  { id: 1, type: "new_offer", title: "Bob offered to help!", message: "Bob B. has offered to help with your 'Grocery Pickup' request.", time: "2 hours ago", read: false, icon: <CheckCircle className="h-5 w-5 text-green-500" />, link: "/chat" },
  { id: 2, type: "post_reply", title: "New message on 'Garden Weeding'", message: "Alice W. sent you a message regarding your gardening offer.", time: "5 hours ago", read: true, icon: <BellRing className="h-5 w-5 text-primary" />, link: "/chat" },
  { id: 3, type: "system_alert", title: "Profile Verification Pending", message: "Your profile verification is still under review. We'll notify you soon.", time: "1 day ago", read: true, icon: <AlertTriangle className="h-5 w-5 text-yellow-500" /> },
  { id: 4, type: "new_request_nearby", title: "New Request Nearby!", message: "Charlie B. needs help moving a couch in your area (90210).", time: "15 min ago", read: false, icon: <BellRing className="h-5 w-5 text-accent" />, link: "/post/post7" },
];


export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [pushEnabled, setPushEnabled] = useState(false);
  const { toast } = useToast();

  const handleMarkAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    toast({ title: "Notifications Updated", description: "All notifications marked as read." });
  };

  const handleTogglePushNotifications = () => {
    if (!pushEnabled) {
      if (typeof window !== "undefined" && "Notification" in window) {
        Notification.requestPermission().then(permission => {
          if (permission === "granted") {
            setPushEnabled(true);
            toast({ title: "Push Notifications Enabled (Demo)", description: "You would now receive push notifications." });
            // Here you would typically send the subscription to your server
          } else {
            toast({ title: "Push Notifications Denied", description: "You can enable them in browser settings.", variant: "destructive" });
          }
        });
      } else {
        toast({ title: "Push Notifications Not Supported", description: "Your browser does not support push notifications.", variant: "destructive" });
      }
    } else {
      setPushEnabled(false);
      toast({ title: "Push Notifications Disabled (Demo)", description: "You will no longer receive push notifications." });
      // Here you would typically remove the subscription from your server
    }
  };


  return (
    <div className="flex flex-col items-center justify-start min-h-[calc(100vh-200px)] p-4">
      <Card className="w-full max-w-xl shadow-xl">
        <CardHeader className="text-center border-b">
           <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
            <BellRing className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="font-headline text-3xl">Your Notifications</CardTitle>
          <CardDescription className="text-md">Stay updated with the latest activity on Neighborly.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Switch id="push-notifications" checked={pushEnabled} onCheckedChange={handleTogglePushNotifications} />
              <Label htmlFor="push-notifications">Enable Push Notifications (Demo)</Label>
            </div>
             <Button variant="outline" size="sm" onClick={handleMarkAllRead} disabled={notifications.every(n => n.read)}>
                Mark All Read
             </Button>
          </div>
          <Separator />
          {notifications.length > 0 ? (
            notifications.map((notification, index) => (
              <React.Fragment key={notification.id}>
                <div className={`p-4 rounded-lg flex items-start gap-3 transition-colors ${notification.read ? 'bg-secondary/50 hover:bg-secondary/70' : 'bg-primary/10 hover:bg-primary/20'}`}>
                  <div className="shrink-0 mt-1">
                    {notification.icon}
                  </div>
                  <div className="flex-grow">
                    <h4 className={`font-semibold ${notification.read ? 'text-muted-foreground' : 'text-foreground'}`}>{notification.title}</h4>
                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                    {notification.link && (
                       <Button variant="link" size="sm" className="p-0 h-auto text-xs mt-1" asChild>
                        <a href={notification.link}>View Details</a>
                      </Button>
                    )}
                  </div>
                  {!notification.read && (
                    <Button variant="ghost" size="sm" className="text-xs h-auto py-1 px-2" onClick={() => handleMarkAsRead(notification.id)}>Mark as read</Button>
                  )}
                </div>
                {index < notifications.length -1 && <Separator />}
              </React.Fragment>
            ))
          ) : (
            <p className="text-muted-foreground text-center py-6">No new notifications right now.</p>
          )}
          
        </CardContent>
        <CardFooter className="flex flex-col items-center text-center gap-2 pt-4 border-t">
           <Button variant="outline" disabled>
             <Settings className="mr-2 h-4 w-4" /> Manage All Notification Settings (Demo)
            </Button>
           <p className="text-xs text-muted-foreground">
            Full push notification integration requires backend setup.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
