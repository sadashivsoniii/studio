
import type { Sentiment } from "@/ai/flows/analyze-sentiment-flow"; // Import Sentiment type

export type User = {
  id: string;
  name: string;
  avatarUrl?: string;
  dataAiHint?: string;
  postalCode: string;
  bio?: string;
  completionRate?: number;
  verified?: boolean;
  averageRating?: number;
  reviewCount?: number;
  isBannedDemo?: boolean; // For client-side admin demo
};

export type PostType = 'request' | 'offer';

export const categories = [
  "Gardening",
  "Tutoring",
  "Education", // Added to match image example
  "Lending", // Added to match image example
  "Repairs",
  "Errands",
  "Pet Care",
  "Tech Help",
  "Moving",
  "Cleaning",
  "Events",
  "Childcare",
  "Elderly Care",
  "Transportation",
  // "Tool Lending", // "Lending" is more generic and used in image
  "Other"
] as const;
export type Category = typeof categories[number];

export type Post = {
  id: string;
  userId: string;
  type: PostType;
  title: string;
  description: string;
  category?: Category;
  postalCode: string;
  compensation?: string;
  createdAt: string;
  user?: User;
  status?: 'open' | 'in-progress' | 'completed' | 'cancelled';
  scheduledTime?: string;
  availabilityMock?: string; // Added for info like "Twice a week"
  isModeratedDemo?: boolean; // For client-side admin demo
  distanceMock?: string;
};

export type Review = {
  id: string;
  postId: string;
  reviewerId: string;
  revieweeId: string;
  rating: number;
  comment: string;
  createdAt: string;
  reviewer?: User;
  sentiment?: Sentiment; // Added sentiment field
};

export type NavItem = {
  title: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  disabled?: boolean;
};

