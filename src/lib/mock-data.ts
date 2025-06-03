
import type { User, Post, Review, Category, Sentiment } from '@/types';
import { categories as appCategories } from '@/types'; 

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
    name: 'Charlie Brown', // Will be displayed as Charlie B. in card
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
    reviewerId: 'user1', 
    revieweeId: 'user2', 
    rating: 5,
    comment: 'Bob was super helpful and his tools were in great condition! Highly recommend.',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(), 
    reviewer: baseUsers.find(u => u.id === 'user1'),
    sentiment: 'positive',
  },
  {
    id: 'review2',
    postId: 'post5',
    reviewerId: 'user3', 
    revieweeId: 'user2', 
    rating: 4,
    comment: 'Great service, Bob was friendly. The saw was a bit old but worked fine.',
    createdAt: new Date(Date.now() - 86400000 * 0.5).toISOString(), 
    reviewer: baseUsers.find(u => u.id === 'user3'),
    sentiment: 'positive',
  },
  {
    id: 'review3',
    postId: 'post1', 
    reviewerId: 'user2', 
    revieweeId: 'user1', 
    rating: 4.5,
    comment: 'Alice did a wonderful job with the garden. Very knowledgeable.',
    createdAt: new Date(Date.now() - 86400000 * 1.5).toISOString(),
    reviewer: baseUsers.find(u => u.id === 'user2'),
    sentiment: 'positive',
  },
  {
    id: 'review4',
    postId: 'post3', 
    reviewerId: 'user1', 
    revieweeId: 'user3', 
    rating: 5,
    comment: 'Charlie was very clear with his request, made the grocery pickup easy!',
    createdAt: new Date(Date.now() - 86400000 * 0.2).toISOString(),
    reviewer: baseUsers.find(u => u.id === 'user1'),
    sentiment: 'positive',
  },
   {
    id: 'review5',
    postId: 'post2', 
    reviewerId: 'user1', 
    revieweeId: 'user2', 
    rating: 4.2,
    comment: 'Bob fixed my fan quickly. Professional service.',
    createdAt: new Date(Date.now() - 86400000 * 0.8).toISOString(),
    reviewer: baseUsers.find(u => u.id === 'user1'),
    sentiment: 'positive',
  },
  {
    id: 'review6',
    postId: 'post7', 
    reviewerId: 'user2', 
    revieweeId: 'user3', 
    rating: 2,
    comment: 'Charlie was late and the couch was heavier than described. Not a great experience.',
    createdAt: new Date(Date.now() - 86400000 * 0.1).toISOString(),
    reviewer: baseUsers.find(u => u.id === 'user2'),
    sentiment: 'negative',
  }
];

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
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(), 
    user: mockUsers.find(u => u.id === 'user1'),
    status: 'open',
    compensation: 'Volunteer / Barter',
    distanceMock: '1.2 km away'
  },
  {
    id: 'post2',
    userId: 'user2',
    type: 'offer',
    title: 'Ceiling Fan Repair/Installation',
    description: 'Experienced in fixing and installing ceiling fans. Tools provided.',
    category: 'Repairs',
    postalCode: '90211',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(), // 5 hours ago
    user: mockUsers.find(u => u.id === 'user2'),
    status: 'open',
    compensation: '₹2500 fixed',
    distanceMock: '0.5 km away'
  },
  {
    id: 'post3', // This post will resemble the image more closely
    userId: 'user3',
    type: 'request',
    title: 'Math Tutor Needed for 8th Grade',
    description: 'Looking for someone who can help my son with algebra twice a week. Preferably someone with teaching experience.',
    category: 'Tutoring',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
    user: mockUsers.find(u => u.id === 'user3'), // User will be Charlie B.
    status: 'open',
    compensation: '₹300 per hour',
    distanceMock: '0.8 km away'
  },
  {
    id: 'post4',
    userId: 'user1',
    type: 'request',
    title: 'Looking for a reliable dog walker',
    description: 'Need someone to walk my medium-sized dog, Sparky, twice a week.',
    category: 'Pet Care',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(), 
    user: mockUsers.find(u => u.id === 'user1'),
    status: 'in-progress',
    scheduledTime: new Date(Date.now() + 86400000 * 2).toISOString(),
    compensation: '₹150 per walk',
    distanceMock: 'Nearby'
  },
  {
    id: 'post5',
    userId: 'user2',
    type: 'offer',
    title: 'Tool Lending - Power Drill & Saw',
    description: 'Have a power drill and a circular saw available for neighbors to borrow.',
    category: 'Tool Lending',
    postalCode: '90211',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(), 
    user: mockUsers.find(u => u.id === 'user2'),
    status: 'completed',
    compensation: 'Free to borrow',
    distanceMock: '0.3 km away'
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
    compensation: '₹200/hr for complex issues (Free for quick tips)',
    distanceMock: '1.5 km away'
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
    compensation: 'Pizza & gratitude!',
    distanceMock: 'Next Street'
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
    compensation: '₹1000',
    distanceMock: 'Walking distance'
  }
];


    
