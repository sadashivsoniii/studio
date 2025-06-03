
export type User = {
  id: string;
  name: string;
  avatarUrl?: string;
  dataAiHint?: string; // Added from user-avatar.tsx usage
  postalCode: string;
  bio?: string;
  completionRate?: number; // e.g., 0.95 for 95%
  verified?: boolean;
  averageRating?: number;
  reviewCount?: number;
};

export type PostType = 'request' | 'offer';

export const categories = [
  "Gardening", 
  "Tutoring", 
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
  "Tool Lending",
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
  createdAt: string; // ISO date string
  user?: User; // Optionally populated
  status?: 'open' | 'in-progress' | 'completed' | 'cancelled';
  scheduledTime?: string; // ISO date string for scheduled tasks
};

export type Review = {
  id: string;
  postId: string;
  reviewerId: string;
  revieweeId: string;
  rating: number; // 1-5 stars
  comment: string;
  createdAt: string; // ISO date string
  reviewer?: User; // Optionally populated
};

export type NavItem = {
  title: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  disabled?: boolean;
};
