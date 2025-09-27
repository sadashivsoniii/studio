
import type React from 'react';
import { Briefcase, GraduationCap, HandCoins, Wrench, SearchCode, Home, Sprout, Package, Car, MessageCircle, UserRound, ShieldQuestion } from 'lucide-react';

export type User = {
  id: string;
  name: string;
  email?: string;
  phone?: string;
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

export type CategoryInfo = {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
};

// Main categories list
export const categories: CategoryInfo[] = [
  { name: "Gardening", icon: Sprout, description: "Lawn care, planting, garden design" },
  { name: "Tutoring", icon: GraduationCap, description: "Academic help for all subjects and levels" },
  { name: "Lending", icon: HandCoins, description: "Borrow tools, equipment, or other items" },
  { name: "Repairs", icon: Wrench, description: "Fixes for home, auto, and electronics" },
  { name: "Errands", icon: Package, description: "Grocery shopping, deliveries, and pickups" },
  { name: "Pet Care", icon: Home, description: "Dog walking, pet sitting, grooming" },
  { name: "Tech Help", icon: SearchCode, description: "Computer support, software setup, device help" },
  { name: "Moving", icon: Car, description: "Help with packing, loading, and transport" },
  { name: "Advice", icon: MessageCircle, description: "Mentorship, guidance, consultations" },
  { name: "Volunteering", icon: UserRound, description: "Community service and non-profit help" },
  { name: "Education", icon: GraduationCap, description: "Teaching, coaching, and learning" },
  { name: "Other", icon: ShieldQuestion, description: "Miscellaneous requests and offers" }
] as const;


// Type for category names only, derived from the above
export type Category = typeof categories[number]['name'];

export const categoryMap: Record<Category, CategoryInfo> = categories.reduce((acc, cat) => {
  acc[cat.name] = cat;
  return acc;
}, {} as Record<Category, CategoryInfo>);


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
  scheduledTime?: string; // Can be ISO string or descriptive string
  isModeratedDemo?: boolean; // For client-side admin demo
};

export type Sentiment = 'positive' | 'negative' | 'neutral';

export type Review = {
  id: string;
  postId: string;
  reviewerId: string;
  revieweeId: string;
  rating: number; // e.g., 4.5
  comment: string;
  createdAt: string; // ISO string
  reviewer?: User; // The user object of the person who wrote the review
  sentiment?: Sentiment; // Optional sentiment
};

export type NavItem = {
  title: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  disabled?: boolean;
};
