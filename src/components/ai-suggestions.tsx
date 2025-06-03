
"use client";

import { useState } from 'react';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Lightbulb, ArrowRight } from 'lucide-react';
import { suggestLocalNeeds, type SuggestLocalNeedsOutput } from '@/ai/flows/suggest-local-needs';
import { useToast } from "@/hooks/use-toast";
import { useRouter } from 'next/navigation';
import type { Category } from '@/types';

const FormSchema = z.object({
  postalCode: z.string().min(3, {
    message: "Postal code must be at least 3 characters.",
  }).max(10, {
    message: "Postal code must be at most 10 characters.",
  }),
});

export function AiSuggestions() {
  const [suggestions, setSuggestions] = useState<SuggestLocalNeedsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      postalCode: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setError(null);
    setSuggestions(null);
    try {
      const result = await suggestLocalNeeds({ postalCode: data.postalCode });
      setSuggestions(result);
      if (result.length === 0) {
        toast({
            title: "No suggestions found",
            description: "Try a different postal code or check back later.",
        });
      }
    } catch (err) {
      console.error("Error fetching AI suggestions:", err);
      setError("Failed to fetch suggestions. Please try again.");
      toast({
        title: "Error",
        description: "Failed to fetch suggestions. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleSuggestionClick = (title: string, category?: Category) => {
    const queryParams = new URLSearchParams();
    queryParams.set('title', title);
    if (category) {
      queryParams.set('category', category);
    }
    queryParams.set('type', 'request'); // Default to 'request' for AI suggestions
    router.push(`/post/new?${queryParams.toString()}`);
  };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <div className="flex items-center space-x-2">
          <Lightbulb className="h-6 w-6 text-primary" />
          <CardTitle className="font-headline">Local Need Ideas</CardTitle>
        </div>
        <CardDescription>Enter your postal code to get AI-powered suggestions for common needs in your area. Click a suggestion to start a new post!</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="postalCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Postal Code</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 90210" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {error && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {suggestions && suggestions.length > 0 && (
              <div>
                <h4 className="font-medium mb-2 text-sm">Suggested Needs:</h4>
                <ul className="space-y-2">
                  {suggestions.map((suggestion, index) => (
                    <li key={index}>
                      <Button 
                        variant="outline" 
                        className="w-full justify-start text-left h-auto py-2"
                        onClick={() => handleSuggestionClick(suggestion.title, suggestion.category)}
                      >
                        <span className="flex-grow">{suggestion.title} {suggestion.category && <span className="text-xs text-muted-foreground ml-1">({suggestion.category})</span>}</span>
                        <ArrowRight className="h-4 w-4 ml-2 text-primary" />
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
             {suggestions && suggestions.length === 0 && !isLoading && (
              <p className="text-sm text-muted-foreground">No specific suggestions found for this area. Feel free to post any need you have!</p>
            )}
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Get Suggestions
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
