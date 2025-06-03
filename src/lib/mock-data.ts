
import type { User, Post, Review, Category } from '@/types';
import { categories as appCategories } from '@/types'; // Ensure consistent categories

// Initial User Data (without averageRating and reviewCount yet)
const baseUsers: Omit<User, 'averageRating' | 'reviewCount'>[] = [
  {
    id: 'user1',
    name: 'Alice Wonderland',
    avatarUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'profile woman',
    postalCode: '90210',
    bio: 'Loves gardening and helping neighbors. Available on weekends.',
    completionRate: 0.98,
    verified: true,
  },
  {
    id: 'user2',
    name: 'Bob The Builder',
    avatarUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'profile man',
    postalCode: '90211',
    bio: 'Handy with tools and minor home repairs. Quick and reliable.',
    completionRate: 0.92,
    verified: true,
  },
  {
    id: 'user3',
    name: 'Charlie Brown',
    avatarUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'profile child',
    postalCode: '90210',
    bio: 'Student offering math tutoring for K-8.',
    completionRate: 0.85,
    verified: false,
  },
];

export const mockReviews: Review[] = [
  {
    id: 'review1',
    postId: 'post5', 
    reviewerId: 'user1', // Alice reviews Bob
    revieweeId: 'user2', // Bob is reviewed
    rating: 5,
    comment: 'Bob was super helpful and his tools were in great condition! Highly recommend.',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(), 
    reviewer: baseUsers.find(u => u.id === 'user1'),
  },
  {
    id: 'review2',
    postId: 'post5',
    reviewerId: 'user3', // Charlie reviews Bob
    revieweeId: 'user2', // Bob is reviewed
    rating: 4,
    comment: 'Great service, Bob was friendly. The saw was a bit old but worked fine.',
    createdAt: new Date(Date.now() - 86400000 * 0.5).toISOString(), 
    reviewer: baseUsers.find(u => u.id === 'user3'),
  },
  {
    id: 'review3',
    postId: 'post1', // Alice's gardening offer
    reviewerId: 'user2', // Bob reviews Alice
    revieweeId: 'user1', // Alice is reviewed
    rating: 4.5,
    comment: 'Alice did a wonderful job with the garden. Very knowledgeable.',
    createdAt: new Date(Date.now() - 86400000 * 1.5).toISOString(),
    reviewer: baseUsers.find(u => u.id === 'user2'),
  },
  {
    id: 'review4',
    postId: 'post3', // Charlie's grocery request
    reviewerId: 'user1', // Alice reviews Charlie
    revieweeId: 'user3', // Charlie is reviewed
    rating: 5,
    comment: 'Charlie was very clear with his request, made the grocery pickup easy!',
    createdAt: new Date(Date.now() - 86400000 * 0.2).toISOString(),
    reviewer: baseUsers.find(u => u.id === 'user1'),
  },
   {
    id: 'review5',
    postId: 'post2', // Bob's fan repair offer
    reviewerId: 'user1', // Alice reviews Bob
    revieweeId: 'user2', // Bob is reviewed
    rating: 4.2,
    comment: 'Bob fixed my fan quickly. Professional service.',
    createdAt: new Date(Date.now() - 86400000 * 0.8).toISOString(),
    reviewer: baseUsers.find(u => u.id === 'user1'),
  }
];

// Calculate average ratings and review counts
export const mockUsers: User[] = baseUsers.map(user => {
  const reviewsForUser = mockReviews.filter(review => review.revieweeId === user.id);
  const reviewCount = reviewsForUser.length;
  let averageRating: number | undefined = undefined;
  if (reviewCount > 0) {
    const totalRating = reviewsForUser.reduce((sum, review) => sum + review.rating, 0);
    averageRating = parseFloat((totalRating / reviewCount).toFixed(1));
  }
  return {
    ...user,
    averageRating,
    reviewCount,
  };
});


export const mockPosts: Post[] = [
  {
    id: 'post1',
    userId: 'user1',
    type: 'offer',
    title: 'Weekend Gardening Help',
    description: 'I can help with weeding, planting, and general garden maintenance on Saturdays.',
    category: 'Gardening',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
    user: mockUsers.find(u => u.id === 'user1'),
    status: 'open',
  },
  {
    id: 'post2',
    userId: 'user2',
    type: 'offer',
    title: 'Ceiling Fan Repair/Installation',
    description: 'Experienced in fixing and installing ceiling fans. Tools provided.',
    category: 'Repairs',
    postalCode: '90211',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(), // 1 day ago
    user: mockUsers.find(u => u.id === 'user2'),
    status: 'open',
  },
  {
    id: 'post3',
    userId: 'user3',
    type: 'request',
    title: 'Need help with Grocery Pickup',
    description: 'Looking for someone to pick up groceries for me this Wednesday afternoon.',
    category: 'Errands',
    postalCode: '90210',
    createdAt: new Date().toISOString(),
    user: mockUsers.find(u => u.id === 'user3'),
    status: 'open',
  },
  {
    id: 'post4',
    userId: 'user1',
    type: 'request',
    title: 'Looking for a reliable dog walker',
    description: 'Need someone to walk my medium-sized dog, Sparky, twice a week.',
    category: 'Pet Care',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(), // 3 days ago
    user: mockUsers.find(u => u.id === 'user1'),
    status: 'in-progress',
    scheduledTime: new Date(Date.now() + 86400000 * 2).toISOString(), // Scheduled 2 days from now
  },
  {
    id: 'post5',
    userId: 'user2',
    type: 'offer',
    title: 'Tool Lending - Power Drill & Saw',
    description: 'Have a power drill and a circular saw available for neighbors to borrow.',
    category: 'Tool Lending',
    postalCode: '90211',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(), // 5 days ago
    user: mockUsers.find(u => u.id === 'user2'),
    status: 'completed',
  },
  {
    id: 'post6',
    userId: 'user1',
    type: 'offer',
    title: 'Offering Basic Tech Support',
    description: 'Can help with simple computer issues, software installation, or printer setup. Evenings only.',
    category: 'Tech Help',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    user: mockUsers.find(u => u.id === 'user1'),
    status: 'open',
  },
  {
    id: 'post7',
    userId: 'user3',
    type: 'request',
    title: 'Help Moving a Couch',
    description: 'Need an extra pair of hands to move a couch into my apartment on Saturday morning.',
    category: 'Moving',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 86400000 * 0.5).toISOString(),
    user: mockUsers.find(u => u.id === 'user3'),
    status: 'open',
    scheduledTime: new Date(Date.now() + 86400000 * 1.5).toISOString(),
  },
   {
    id: 'post8',
    userId: 'user2',
    type: 'request',
    title: 'House Cleaning before Party',
    description: 'Looking for someone to help with general house cleaning for 2-3 hours before a party next Friday.',
    category: 'Cleaning',
    postalCode: '90211',
    createdAt: new Date(Date.now() - 86400000 * 6).toISOString(), 
    user: mockUsers.find(u => u.id === 'user2'),
    status: 'open',
  }
];
