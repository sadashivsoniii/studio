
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
import { CalendarIcon, Loader2, FileText, Users } from "lucide-react";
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
  category: z.custom<Category>((val) => categories.map(c=>c.name).includes(val as Category), {
    message: "Invalid category selected.",
  }).optional(),
  postalCode: z.string().min(3, "Postal code must be at least 3 characters.").max(10, "Postal code must be at most 10 characters.").optional(),
  compensation: z.string().optional(),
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
          {date ? format(date, "PPP") : <span>dd-mm-yyyy</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          initialFocus
          disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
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
      type: initialType ?? undefined,
      category: initialCategory && categories.map(c=>c.name).includes(initialCategory) ? initialCategory : undefined,
      postalCode: "",
      compensation: "",
    },
  });

  const selectedType = form.watch("type");

  useEffect(() => {
    // This effect runs when searchParams change, allowing AI suggestions to pre-fill the form.
    const title = searchParams.get("title") || "";
    const category = searchParams.get("category") as Category | null;
    const type = searchParams.get("type") as "request" | "offer" | null;

    // Reset form with new values from URL, but keep existing form state if no new values are provided.
    form.reset({
      ...form.getValues(), // Keep existing values
      title: title || form.getValues("title"),
      type: type ?? form.getValues("type"),
      category: category && categories.map(c => c.name).includes(category) ? category : form.getValues("category"),
    });

  }, [searchParams, form]);


  async function onSubmit(data: PostFormValues) {
    setIsLoading(true);
    const submissionData: CreatePostInput = {
      ...data,
      category: data.category || undefined,
      postalCode: data.postalCode || "N/A", // This should be fetched from user profile in a real app
      compensation: data.compensation || undefined,
      scheduledTime: data.scheduledTime ? data.scheduledTime.toISOString() : undefined,
    };
    
    try {
      await createPostAction(submissionData);
      // The redirect is handled inside the server action, but we can show a toast here as feedback.
      toast({
        title: "Post Submitted!",
        description: "Your post is now live. Redirecting...",
      });
    } catch (error: any) {
      // The server action's redirect might be caught as an error on the client
      if (error.digest?.startsWith('NEXT_REDIRECT')) {
        // This is expected. The redirect will happen. No need to do anything.
      } else {
        console.error("Failed to submit post:", error);
        toast({
          title: "Submission Error",
          description: "An unexpected error occurred. Please try again.",
          variant: "destructive",
        });
        setIsLoading(false);
      }
    }
  }

  const handleCancel = () => {
    form.reset();
    router.back();
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl border-border/60">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Create a New Post</CardTitle>
        <CardDescription>Share what you need or what you can offer to your community.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem className="space-y-3">
                   <FormLabel>What kind of post is this?</FormLabel>
                  <FormControl>
                    <div className="grid grid-cols-2 gap-2 sm:gap-4">
                       <Button
                        type="button"
                        variant={selectedType === "request" ? "default" : "outline"}
                        onClick={() => form.setValue("type", "request", { shouldValidate: true })}
                        className={cn(
                          "w-full h-12 text-base flex items-center justify-center gap-2",
                          selectedType !== "request" && "border-primary text-primary hover:bg-primary/10 hover:text-primary"
                        )}
                      >
                        <FileText className="h-5 w-5" />
                        Request Help
                      </Button>
                      <Button
                        type="button"
                        variant={selectedType === "offer" ? "default" : "outline"}
                        onClick={() => form.setValue("type", "offer", { shouldValidate: true })}
                        className={cn(
                          "w-full h-12 text-base flex items-center justify-center gap-2",
                          selectedType !== "offer" && "border-primary text-primary hover:bg-primary/10 hover:text-primary"
                        )}
                      >
                        <Users className="h-5 w-5" />
                        Offer Help
                      </Button>
                    </div>
                  </FormControl>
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
                    <Input placeholder="E.g., Math Tutor Needed for Grade 8" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                   <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map(cat => (
                          <SelectItem key={cat.name} value={cat.name}>{cat.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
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
                    <Textarea placeholder="Describe what you need or what you can offer..." className="min-h-[120px]" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="compensation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Compensation (optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="E.g., ₹300 per hour, or 'Free'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="scheduledTime"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Preferred Date (optional)</FormLabel>
                  <DatePicker date={field.value} setDate={field.onChange} />
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex justify-end gap-2 pt-8 border-t">
            <Button type="button" variant="outline" onClick={handleCancel} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading || !selectedType}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? "Posting..." : "Create Post"}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}

    