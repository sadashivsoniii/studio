import type { User, Post, Review } from '@/types';

export const mockUsers: User[] = [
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
    postalCode: '90210',
    bio: 'Student offering math tutoring for K-8.',
    completionRate: 0.85,
    verified: false,
  },
];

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
    user: mockUsers[0],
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
    user: mockUsers[1],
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
    user: mockUsers[2],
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
    user: mockUsers[0],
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
    user: mockUsers[1],
    status: 'completed',
  },
];

export const mockReviews: Review[] = [
  {
    id: 'review1',
    postId: 'post5', // Assuming post5 was completed
    reviewerId: 'user1',
    revieweeId: 'user2',
    rating: 5,
    comment: 'Bob was super helpful and his tools were in great condition! Highly recommend.',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(), // 1 day ago
    reviewer: mockUsers[0],
  },
  {
    id: 'review2',
    postId: 'post5',
    reviewerId: 'user3',
    revieweeId: 'user2',
    rating: 4,
    comment: 'Great service, Bob was friendly. The saw was a bit old but worked fine.',
    createdAt: new Date(Date.now() - 86400000 * 0.5).toISOString(), // 12 hours ago
    reviewer: mockUsers[2],
  },
];
