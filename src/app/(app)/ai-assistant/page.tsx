
"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles, Send, User, Bot } from 'lucide-react';
import { chatWithAssistant, type AssistantChatInput, type AssistantChatOutput } from '@/ai/flows/assistant-chat-flow';
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'; // For bot avatar

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
}

export default function AiAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = { id: Date.now().toString(), sender: 'user', text: inputValue };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const result: AssistantChatOutput = await chatWithAssistant({ message: userMessage.text });
      const assistantMessage: ChatMessage = { id: (Date.now() + 1).toString(), sender: 'assistant', text: result.reply };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      console.error("Error chatting with assistant:", err);
      toast({
        title: "Error",
        description: "Could not connect to the AI assistant. Please try again.",
        variant: "destructive",
      });
      const errorMessage: ChatMessage = { id: (Date.now() + 1).toString(), sender: 'assistant', text: "Sorry, I'm having trouble connecting right now." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    if (scrollAreaRef.current) {
      // The actual scrollable element might be nested. Inspect your ScrollArea's DOM structure if this doesn't work.
      // For ShadCN's ScrollArea, it's often the first child of the direct child of the ScrollArea component.
      const viewport = scrollAreaRef.current.querySelector('div > div');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, [messages]);


  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] p-4">
      <Card className="w-full max-w-2xl shadow-xl flex flex-col h-[70vh]">
        <CardHeader className="text-center border-b">
          <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit mb-3">
            <Bot className="h-10 w-10 text-primary" />
          </div>
          <CardTitle className="font-headline text-2xl">Neighborly AI Assistant</CardTitle>
          <CardDescription className="text-sm">
            Ask me anything about Neighborly or how to use the app!
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow overflow-hidden p-0">
          <ScrollArea className="h-full p-4 sm:p-6" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender === 'assistant' && (
                    <Avatar className="h-8 w-8 shrink-0 self-start">
                      <AvatarFallback className="bg-primary text-primary-foreground"><Bot className="h-5 w-5" /></AvatarFallback>
                    </Avatar>
                  )}
                  <div className={`max-w-[75%] p-3 rounded-lg shadow-sm ${msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                    <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                  </div>
                  {msg.sender === 'user' && (
                     <Avatar className="h-8 w-8 shrink-0 self-start">
                      <AvatarFallback><User className="h-5 w-5 text-muted-foreground" /></AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start items-end gap-2">
                   <Avatar className="h-8 w-8 shrink-0 self-start">
                      <AvatarFallback className="bg-primary text-primary-foreground"><Bot className="h-5 w-5" /></AvatarFallback>
                    </Avatar>
                  <div className="max-w-[75%] p-3 rounded-lg bg-secondary shadow-sm">
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                  </div>
                </div>
              )}
               {messages.length === 0 && !isLoading && (
                <div className="text-center py-10 text-muted-foreground">
                  <Sparkles className="h-10 w-10 mx-auto mb-2 opacity-50" />
                  <p>No messages yet. Start the conversation!</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter className="border-t p-4">
          <form onSubmit={handleSubmit} className="flex w-full gap-2">
            <Input
              placeholder="Type your message..."
              className="flex-grow"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading || !inputValue.trim()}>
              {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </CardFooter>
      </Card>
       <p className="text-xs text-muted-foreground mt-4 text-center max-w-md">
        This is a basic AI assistant. For complex issues, please refer to our help section or contact support (when available).
      </p>
    </div>
  );
}
