
"use client";

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send } from "lucide-react"; // Removed User and Bot icons as they are part of AvatarFallback
import { mockUsers } from '@/lib/mock-data'; // For mock user data

interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'other';
  avatar?: string;
  name?: string;
  timestamp: string;
}

const otherUser = mockUsers.find(u => u.id === 'user1'); // Mock conversation with Alice (Rahul S.)
const currentUser = mockUsers.find(u => u.id === 'user2'); // Mock current user as Bob (Anita P.)

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', text: `Hi ${currentUser?.name?.split(' ')[0] || 'there'}! I saw your offer for gardening help. Are you available next Saturday?`, sender: 'other', avatar: otherUser?.avatarUrl, name: otherUser?.name?.split(' ')[0], timestamp: "10:30 AM" },
    { id: '2', text: `Hey ${otherUser?.name?.split(' ')[0] || 'there'}! Yes, Saturday works for me. What time were you thinking?`, sender: 'user', avatar: currentUser?.avatarUrl, name: "You", timestamp: "10:32 AM" },
  ]);
  const [inputValue, setInputValue] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      avatar: currentUser?.avatarUrl,
      name: "You",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, newMessage]);
    setInputValue('');

    // Mock reply for demonstration
    setTimeout(() => {
      const replyMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: "Okay, sounds good!",
        sender: 'other',
        avatar: otherUser?.avatarUrl,
        name: otherUser?.name.split(' ')[0],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, replyMessage]);
    }, 1000);
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollElement = scrollAreaRef.current.querySelector('div > div'); // Target the inner div for scrolling
      if (scrollElement) {
        scrollElement.scrollTop = scrollElement.scrollHeight;
      }
    }
  }, [messages]);


  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] p-4">
      <Card className="w-full max-w-2xl shadow-xl flex flex-col h-[70vh]">
        <CardHeader className="border-b">
          <div className="flex items-center space-x-3 p-1 sm:p-2"> {/* Adjusted padding */}
            <Avatar className="h-10 w-10">
                <AvatarImage src={otherUser?.avatarUrl} alt={otherUser?.name} data-ai-hint={otherUser?.dataAiHint || "profile person"} />
                <AvatarFallback>{otherUser?.name?.charAt(0) || 'N'}</AvatarFallback>
            </Avatar>
            <div>
                <CardTitle className="font-headline text-lg">{otherUser?.name || "Neighbor"}</CardTitle>
                <div className="flex items-center text-xs text-muted-foreground">
                  <span className="relative flex h-2.5 w-2.5 mr-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                  </span>
                  Online
                </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-grow overflow-hidden p-0">
          <ScrollArea className="h-full p-4 sm:p-6" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender === 'other' && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={msg.avatar} alt={msg.name} data-ai-hint="profile person" />
                      <AvatarFallback>{msg.name?.charAt(0)}</AvatarFallback>
                    </Avatar>
                  )}
                  <div className={`max-w-[70%] p-3 rounded-lg shadow-sm ${msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                    <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-primary-foreground/70 text-right' : 'text-muted-foreground text-left'}`}>{msg.timestamp}</p>
                  </div>
                   {msg.sender === 'user' && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={msg.avatar} alt={msg.name} data-ai-hint="profile person"/>
                      <AvatarFallback>{msg.name?.charAt(0)}</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter className="border-t p-4">
          <form onSubmit={handleSendMessage} className="flex w-full gap-2">
            <Input
              placeholder="Type your message..."
              className="flex-grow"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <Button type="submit" disabled={!inputValue.trim()}>
              <Send className="h-5 w-5" />
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </CardFooter>
      </Card>
       <p className="text-xs text-muted-foreground mt-4 text-center max-w-md">
        This is a demo chat interface. Messages are not sent or stored. Full chat functionality coming soon.
      </p>
    </div>
  );
}

