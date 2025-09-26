
import type { Sentiment } from "@/ai/flows/analyze-sentiment-flow"; // Import Sentiment type
import type React from 'react';
import { Briefcase, GraduationCap, HandCoins, Wrench, SearchCode, Home, Sprout, Package, Car, MessageCircle, UserRound, ShieldQuestion, HandHeart, Settings, Building, Sparkles, Palette, Utensils, Baby } from 'lucide-react';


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

export type CategoryInfo = {
  name: string;
  icon?: React.ComponentType<{ className?: string }>;
  description?: string;
  borderColor?: string;
  badgeColors?: string;
};

// Expanded list of categories with icons and colors
export const categories: CategoryInfo[] = [
  { name: "Gardening", icon: Sprout, description: "Lawn care, planting, garden design", borderColor: "bg-green-500", badgeColors: "bg-green-200/80 text-green-900" },
  { name: "Tutoring", icon: GraduationCap, description: "Academic help for all subjects and levels", borderColor: "bg-blue-500", badgeColors: "bg-blue-200/80 text-blue-900" },
  { name: "Education", icon: GraduationCap, description: "Lessons, workshops, and skill sharing", borderColor: "bg-purple-500", badgeColors: "bg-purple-200/80 text-purple-900" },
  { name: "Lending", icon: HandCoins, description: "Borrow tools, equipment, or other items", borderColor: "bg-yellow-500", badgeColors: "bg-yellow-200/80 text-yellow-900" },
  { name: "Repairs", icon: Wrench, description: "Fixes for home, auto, and electronics", borderColor: "bg-red-500", badgeColors: "bg-red-200/80 text-red-900" },
  { name: "Errands", icon: Package, description: "Grocery shopping, deliveries, and pickups", borderColor: "bg-orange-500", badgeColors: "bg-orange-200/80 text-orange-900" },
  { name: "Pet Care", icon: Home, description: "Dog walking, pet sitting, grooming", borderColor: "bg-purple-500", badgeColors: "bg-purple-200/80 text-purple-900" },
  { name: "Tech Help", icon: SearchCode, description: "Computer support, software setup, device help", borderColor: "bg-indigo-500", badgeColors: "bg-indigo-200/80 text-indigo-900" },
  { name: "Moving", icon: Car, description: "Help with packing, loading, and transport", borderColor: "bg-cyan-500", badgeColors: "bg-cyan-200/80 text-cyan-900" },
  { name: "Cleaning", icon: Sparkles, description: "Home and office cleaning services", borderColor: "bg-teal-500", badgeColors: "bg-teal-200/80 text-teal-900" },
  { name: "Events", icon: Palette, description: "Help with planning, setup, or staffing events", borderColor: "bg-pink-500", badgeColors: "bg-pink-200/80 text-pink-900" },
  { name: "Childcare", icon: Baby, description: "Babysitting and nanny services", borderColor: "bg-rose-500", badgeColors: "bg-rose-200/80 text-rose-900" },
  { name: "Elderly Care", icon: UserRound, description: "Companion care, assistance for seniors", borderColor: "bg-lime-500", badgeColors: "bg-lime-200/80 text-lime-900" },
  { name: "Transportation", icon: Car, description: "Rides, carpooling, and item transport", borderColor: "bg-sky-500", badgeColors: "bg-sky-200/80 text-sky-900" },
  { name: "Advice", icon: MessageCircle, description: "Mentorship, guidance, consultations", borderColor: "bg-violet-500", badgeColors: "bg-violet-200/80 text-violet-900" },
  { name: "Handywork", icon: Settings, description: "General home improvement tasks", borderColor: "bg-amber-500", badgeColors: "bg-amber-200/80 text-amber-900" },
  { name: "Housing", icon: Building, description: "Temporary stays, room shares", borderColor: "bg-fuchsia-500", badgeColors: "bg-fuchsia-200/80 text-fuchsia-900" },
  { name: "Food", icon: Utensils, description: "Meal prep, cooking, baking", borderColor: "bg-emerald-500", badgeColors: "bg-emerald-200/80 text-emerald-900" },
  { name: "Other", icon: ShieldQuestion, description: "Miscellaneous requests and offers", borderColor: "bg-gray-500", badgeColors: "bg-gray-200/80 text-gray-900" }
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
