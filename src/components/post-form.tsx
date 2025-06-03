
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useRouter, useSearchParams } from "next/navigation";
import { CalendarIcon, Loader2 } from "lucide-react";
import { useState, type HTMLAttributes, useEffect } from "react";
import { categories, type Category } from "@/types";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { createPostAction, type CreatePostInput } from '@/app/actions/post-actions';

const postFormSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters.").max(100, "Title must be at most 100 characters."),
  description: z.string().min(10, "Description must be at least 10 characters.").max(500, "Description must be at most 500 characters."),
  type: z.enum(["request", "offer"], { required_error: "You must select a post type." }),
  category: z.custom<Category>((val) => categories.includes(val as Category), {
    message: "Invalid category selected.",
  }).optional(),
  postalCode: z.string().min(3, "Postal code must be at least 3 characters.").max(10, "Postal code must be at most 10 characters."),
  scheduledTime: z.date().optional(),
});

type PostFormValues = z.infer<typeof postFormSchema>;

interface DatePickerProps extends HTMLAttributes<HTMLDivElement> {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
}

function DatePicker({ date, setDate, className }: DatePickerProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          className={cn(
            "w-full justify-start text-left font-normal",
            !date && "text-muted-foreground",
            className
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {date ? format(date, "PPP") : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}

export function PostForm() {
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);

  const initialTitle = searchParams.get("title") || "";
  const initialCategory = searchParams.get("category") as Category | null;
  const initialType = searchParams.get("type") as "request" | "offer" | null;

  const form = useForm<PostFormValues>({
    resolver: zodResolver(postFormSchema),
    defaultValues: {
      title: initialTitle,
      description: "",
      type: initialType && ["request", "offer"].includes(initialType) ? initialType : undefined,
      category: initialCategory && categories.includes(initialCategory) ? initialCategory : undefined,
      postalCode: "",
    },
  });

  useEffect(() => {
    form.reset({
      title: searchParams.get("title") || "",
      description: "",
      type: (searchParams.get("type") as "request" | "offer" | undefined) || undefined,
      category: (searchParams.get("category") as Category | undefined) || undefined,
      postalCode: "",
      scheduledTime: undefined,
    });
  }, [searchParams, form]);


  async function onSubmit(data: PostFormValues) {
    setIsLoading(true);
    const submissionData: CreatePostInput = {
      ...data,
      category: data.category || undefined, // Ensure category is string or undefined
      scheduledTime: data.scheduledTime ? data.scheduledTime.toISOString() : undefined,
    };
    
    try {
      const result = await createPostAction(submissionData);
      if (result.success) {
        toast({
          title: "Post Created!",
          description: result.message,
        });
        router.push('/'); // Redirect to homepage after successful post creation
      } else {
        toast({
          title: "Error Creating Post",
          description: result.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Failed to submit post:", error);
      toast({
        title: "Submission Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Create a New Post</CardTitle>
        <CardDescription>Share a request for help or offer your skills to the community.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Post Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select if this is a request or an offer" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="request">Request (I need help)</SelectItem>
                      <SelectItem value="offer">Offer (I can help)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Need help with garden weeding" {...field} />
                  </FormControl>
                  <FormDescription>A short, clear title for your post.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Provide more details about your request or offer..." className="min-h-[120px]" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category (Optional)</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {categories.map(cat => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="postalCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Postal Code</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 90210" {...field} />
                    </FormControl>
                    <FormDescription>This helps match you with local neighbors.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <FormField
              control={form.control}
              name="scheduledTime"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Preferred Date (Optional)</FormLabel>
                    <DatePicker date={field.value} setDate={field.onChange} />
                  <FormDescription>
                    Select a date if this task needs to be done on a specific day.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? "Submitting..." : "Submit Post"}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
