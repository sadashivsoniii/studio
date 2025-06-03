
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
  description?: string; // Optional: for future use on category pages
};

// Expanded list of categories with icons
export const categories: CategoryInfo[] = [
  { name: "Gardening", icon: Sprout, description: "Lawn care, planting, garden design" },
  { name: "Tutoring", icon: GraduationCap, description: "Academic help for all subjects and levels" },
  { name: "Education", icon: GraduationCap, description: "Lessons, workshops, and skill sharing" },
  { name: "Lending", icon: HandCoins, description: "Borrow tools, equipment, or other items" },
  { name: "Repairs", icon: Wrench, description: "Fixes for home, auto, and electronics" },
  { name: "Errands", icon: Package, description: "Grocery shopping, deliveries, and pickups" },
  { name: "Pet Care", icon: Home, description: "Dog walking, pet sitting, grooming" }, // Replaced Dog with Home as Dog is not in lucide
  { name: "Tech Help", icon: SearchCode, description: "Computer support, software setup, device help" }, // Replaced Laptop with SearchCode
  { name: "Moving", icon: Car, description: "Help with packing, loading, and transport" }, // Replaced Truck with Car
  { name: "Cleaning", icon: Sparkles, description: "Home and office cleaning services" },
  { name: "Events", icon: Palette, description: "Help with planning, setup, or staffing events" }, // Replaced PartyPopper with Palette
  { name: "Childcare", icon: Baby, description: "Babysitting and nanny services" },
  { name: "Elderly Care", icon: UserRound, description: "Companion care, assistance for seniors" }, // Replaced Users with UserRound
  { name: "Transportation", icon: Car, description: "Rides, carpooling, and item transport" },
  { name: "Advice", icon: MessageCircle, description: "Mentorship, guidance, consultations" },
  { name: "Handywork", icon: Settings, description: "General home improvement tasks" },
  { name: "Housing", icon: Building, description: "Temporary stays, room shares" },
  { name: "Food", icon: Utensils, description: "Meal prep, cooking, baking" },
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

