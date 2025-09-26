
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
  color?: string; // Added color property
};

export const categories: CategoryInfo[] = [
  { name: "Gardening", icon: Sprout, description: "Lawn care, planting, garden design", color: '#34D399' },
  { name: "Tutoring", icon: GraduationCap, description: "Academic help for all subjects and levels", color: '#A78BFA' },
  { name: "Education", icon: GraduationCap, description: "Lessons, workshops, and skill sharing", color: '#A78BFA' },
  { name: "Lending", icon: HandCoins, description: "Borrow tools, equipment, or other items", color: '#60A5FA' },
  { name: "Repairs", icon: Wrench, description: "Fixes for home, auto, and electronics", color: '#F87171' },
  { name: "Errands", icon: Package, description: "Grocery shopping, deliveries, and pickups", color: '#FBBF24' },
  { name: "Pet Care", icon: Home, description: "Dog walking, pet sitting, grooming", color: '#FB923C' },
  { name: "Tech Help", icon: SearchCode, description: "Computer support, software setup, device help", color: '#93C5FD' },
  { name: "Moving", icon: Car, description: "Help with packing, loading, and transport", color: '#F472B6' },
  { name: "Cleaning", icon: Sparkles, description: "Home and office cleaning services", color: '#38BDF8' },
  { name: "Events", icon: Palette, description: "Help with planning, setup, or staffing events", color: '#EC4899' },
  { name: "Childcare", icon: Baby, description: "Babysitting and nanny services", color: '#C084FC' },
  { name: "Elderly Care", icon: UserRound, description: "Companion care, assistance for seniors", color: '#818CF8' },
  { name: "Transportation", icon: Car, description: "Rides, carpooling, and item transport", color: '#F472B6' },
  { name: "Advice", icon: MessageCircle, description: "Mentorship, guidance, consultations", color: '#A5B4FC' },
  { name: "Handywork", icon: Settings, description: "General home improvement tasks", color: '#7DD3FC' },
  { name: "Housing", icon: Building, description: "Temporary stays, room shares", color: '#6EE7B7' },
  { name: "Food", icon: Utensils, description: "Meal prep, cooking, baking", color: '#FDBA74' },
  { name: "Other", icon: ShieldQuestion, description: "Miscellaneous requests and offers", color: '#9CA3AF' }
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
