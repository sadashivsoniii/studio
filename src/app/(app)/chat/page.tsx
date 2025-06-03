
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageSquare, Send } from "lucide-react";
import Link from "next/link";

export default function ChatPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] p-4">
      <Card className="w-full max-w-2xl shadow-xl">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
            <MessageSquare className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="font-headline text-3xl">Neighborly Chat</CardTitle>
          <CardDescription className="text-md">
            Connect and communicate directly with your neighbors.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="h-64 overflow-y-auto p-4 border rounded-md bg-muted/30 space-y-4">
            {/* Placeholder for chat messages */}
            <div className="flex justify-start">
              <div className="bg-secondary p-3 rounded-lg max-w-[70%]">
                <p className="text-sm font-semibold">Alice W.</p>
                <p className="text-sm">Hi Bob! I saw your offer for gardening help. Are you available next Saturday?</p>
                <p className="text-xs text-muted-foreground mt-1 text-right">10:30 AM</p>
              </div>
            </div>
            <div className="flex justify-end">
              <div className="bg-primary text-primary-foreground p-3 rounded-lg max-w-[70%]">
                <p className="text-sm font-semibold">You (Bob B.)</p>
                <p className="text-sm">Hey Alice! Yes, Saturday works for me. What time were you thinking?</p>
                 <p className="text-xs text-primary-foreground/80 mt-1 text-right">10:32 AM</p>
              </div>
            </div>
             <div className="text-center text-sm text-muted-foreground py-2">
              Feature under active development. Real-time messaging coming soon!
            </div>
          </div>
          <div className="flex gap-2">
            <Input placeholder="Type your message..." className="flex-grow" disabled />
            <Button disabled>
              <Send className="h-5 w-5" />
              <span className="sr-only">Send</span>
            </Button>
          </div>
        </CardContent>
         <CardFooter className="text-center block">
           <p className="text-xs text-muted-foreground">
            Real-time chat functionality using Firebase or Socket.IO will be implemented soon.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
