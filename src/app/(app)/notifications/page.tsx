import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell } from "lucide-react";

export default function NotificationsPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <Card className="w-full max-w-md text-center shadow-lg">
        <CardHeader>
           <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit mb-4">
            <Bell className="h-10 w-10 text-primary" />
          </div>
          <CardTitle className="font-headline text-2xl">Notifications</CardTitle>
          <CardDescription>Stay updated - feature coming soon!</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            We're working on a notification system to alert you about new requests, offers, and important updates in your locality.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
