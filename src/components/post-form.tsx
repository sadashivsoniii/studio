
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
import { CalendarIcon, Loader2, FileText, Users } from "lucide-react"; // Added FileText, Users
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
  category: z.custom<Category>((val) => categories.map(c=>c.name).includes(val as Category), { // Updated to check against category names
    message: "Invalid category selected.",
  }).optional(),
  postalCode: z.string().min(3, "Postal code must be at least 3 characters.").max(10, "Postal code must be at most 10 characters.").optional(), // Made postalCode optional to match image implicitly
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
          disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))} // Disable past dates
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
      category: initialCategory && categories.map(c=>c.name).includes(initialCategory) ? initialCategory : undefined, // Updated
      postalCode: "", // Default to empty, user will fill if needed
      compensation: "",
    },
  });

  const selectedType = form.watch("type");

  useEffect(() => {
    // Reset form when query params change, useful if navigating from AI suggestions
    form.reset({
      title: searchParams.get("title") || "",
      description: "",
      type: (searchParams.get("type") as "request" | "offer" | undefined) || form.getValues("type") || undefined,
      category: (searchParams.get("category") as Category | undefined) || undefined,
      postalCode: "",
      compensation: "",
      scheduledTime: undefined,
    });
  }, [searchParams, form]);


  async function onSubmit(data: PostFormValues) {
    setIsLoading(true);
    const submissionData: CreatePostInput = {
      ...data,
      category: data.category || undefined,
      postalCode: data.postalCode || "N/A", // Provide a default if postal code becomes truly optional from user perspective
      compensation: data.compensation || undefined,
      scheduledTime: data.scheduledTime ? data.scheduledTime.toISOString() : undefined,
    };
    
    try {
      // The server action will now handle the redirect on success.
      // If it returns (e.g., on error before redirect), we handle that here.
      const result = await createPostAction(submissionData);
      
      // This part of the code might only be reached if createPostAction
      // is modified to *not* redirect on success and returns a result.
      // For now, with the redirect in the action, this toast might not show
      // on successful submission, as the page will navigate away.
      if (result && result.success) { // Check if result is defined
        toast({
          title: "Post Created!",
          description: result.message,
        });
      } else if (result) { // Check if result is defined
        toast({
          title: "Error Creating Post",
          description: result.message,
          variant: "destructive",
        });
      }
    } catch (error: any) {
      // Server actions that redirect throw a specific error that Next.js handles.
      // We only want to show a generic error toast if it's not that specific error.
      // More sophisticated error handling might be needed here depending on how
      // Next.js evolves its handling of errors from redirected server actions.
      if (error.digest?.startsWith('NEXT_REDIRECT')) {
        // This is a redirect error, Next.js will handle it.
        // We might not even reach here if the redirect is successful.
      } else {
        console.error("Failed to submit post:", error);
        toast({
          title: "Submission Error",
          description: "An unexpected error occurred. Please try again.",
          variant: "destructive",
        });
      }
    } finally {
      setIsLoading(false);
    }
  }

  const handleCancel = () => {
    form.reset();
    // router.back(); // Alternative: navigate back
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Create a New Post</CardTitle>
        {/* <CardDescription>Share a request for help or offer your skills to the community.</CardDescription> */}
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  {/* <FormLabel>I want to...</FormLabel> */}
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
                    <Input placeholder="E.g., Math Tutor Needed" {...field} />
                  </FormControl>
                  {/* <FormDescription>A short, clear title for your post.</FormDescription> */}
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
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                    <Textarea placeholder="Describe what you need help with..." className="min-h-[120px]" {...field} />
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
                  <FormLabel>When do you need this? (optional)</FormLabel>
                  <DatePicker date={field.value} setDate={field.onChange} />
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* Removed Postal Code from direct view based on image simplicity, will be collected elsewhere or made less prominent */}
            {/* <FormField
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
            /> */}
          </CardContent>
          <CardFooter className="flex justify-end gap-2 pt-8">
            <Button type="button" variant="outline" onClick={handleCancel} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading || !selectedType}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? "Posting..." : "Post"}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}

