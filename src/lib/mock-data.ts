
import type { User, Post, Review, Category, Sentiment } from '@/types';
import { categories as appCategories } from '@/types';

const baseUsers: Omit<User, 'averageRating' | 'reviewCount'>[] = [
  {
    id: 'user1',
    name: 'Alice Wonderland', // Rahul S.
    avatarUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'profile woman',
    postalCode: '90210',
    bio: 'Loves gardening and helping neighbors. Available on weekends.',
    completionRate: 0.98,
    verified: true,
  },
  {
    id: 'user2',
    name: 'Bob The Builder', // Anita P.
    avatarUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'profile man',
    postalCode: '90211',
    bio: 'Handy with tools and minor home repairs. Quick and reliable.',
    completionRate: 0.92,
    verified: true,
  },
  {
    id: 'user3',
    name: 'Charlie Brown', // Vikram K.
    avatarUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'profile child',
    postalCode: '90210',
    bio: 'Student offering math tutoring for K-8.',
    completionRate: 0.85,
    verified: false,
  },
  {
    id: 'user4',
    name: 'Meera J.',
    avatarUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'profile woman teacher',
    postalCode: '90212',
    bio: 'Experienced language teacher.',
    completionRate: 0.95,
    verified: true,
  },
  {
    id: 'user5',
    name: 'Ravi K.',
    avatarUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'profile man worker',
    postalCode: '90210',
    bio: 'Certified electrician.',
    completionRate: 0.88,
    verified: true,
  },
  {
    id: 'user6',
    name: 'Sanya P.',
    avatarUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'profile woman tech',
    postalCode: '90211',
    bio: 'IT professional offering tech help.',
    completionRate: 0.90,
    verified: true,
  },
  {
    id: 'user7',
    name: 'Arjun M.',
    avatarUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'profile man delivery',
    postalCode: '90212',
    bio: 'Fast and reliable delivery services.',
    completionRate: 0.97,
    verified: true,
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
    rating: 4.0, // Match image example (Rahul S.)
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
    rating: 4.5, // Match image example (Vikram K.)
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
    rating: 5.0, // Match image example (Anita P.)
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
  },
  // Reviews for offer posters
  { id: 'review_mj', postId: 'offer1', reviewerId: 'user2', revieweeId: 'user4', rating: 5.0, comment: 'Meera is an excellent tutor!', createdAt: new Date().toISOString(), reviewer: baseUsers.find(u=>u.id==='user2'), sentiment: 'positive' },
  { id: 'review_rk', postId: 'offer2', reviewerId: 'user1', revieweeId: 'user5', rating: 4.5, comment: 'Ravi fixed the wiring perfectly.', createdAt: new Date().toISOString(), reviewer: baseUsers.find(u=>u.id==='user1'), sentiment: 'positive' },
  { id: 'review_sp', postId: 'offer3', reviewerId: 'user3', revieweeId: 'user6', rating: 4.0, comment: 'Sanya was very helpful with my computer.', createdAt: new Date().toISOString(), reviewer: baseUsers.find(u=>u.id==='user3'), sentiment: 'positive' },
  { id: 'review_am', postId: 'offer4', reviewerId: 'user1', revieweeId: 'user7', rating: 5.0, comment: 'Arjun delivered on time, great service.', createdAt: new Date().toISOString(), reviewer: baseUsers.find(u=>u.id==='user1'), sentiment: 'positive' },
];

export const mockUsers: User[] = baseUsers.map(user => {
  const reviewsForUser = mockReviews.filter(review => review.revieweeId === user.id);
  const reviewCount = reviewsForUser.length;
  let averageRating: number | undefined = undefined;
  if (reviewCount > 0) {
    const totalRating = reviewsForUser.reduce((sum, review) => sum + review.rating, 0);
    averageRating = parseFloat((totalRating / reviewCount).toFixed(1));
  }
  // Specific overrides to match image
  if (user.id === 'user1') { user.name = "Rahul S."; averageRating = 4.0; } // Alice becomes Rahul S.
  if (user.id === 'user2') { user.name = "Anita P."; averageRating = 5.0; } // Bob becomes Anita P.
  if (user.id === 'user3') { user.name = "Vikram K."; averageRating = 4.5; } // Charlie becomes Vikram K.
  if (user.id === 'user4') { averageRating = 5.0; }
  if (user.id === 'user5') { averageRating = 4.5; }
  if (user.id === 'user6') { averageRating = 4.0; }
  if (user.id === 'user7') { averageRating = 5.0; }

  return {
    ...user,
    averageRating,
    reviewCount,
  };
});


export const mockPosts: Post[] = [
  {
    id: 'request1',
    userId: 'user1', // Rahul S.
    type: 'request',
    title: 'Math Tutor Needed for 8th Grade',
    description: 'Looking for someone who can help my son with algebra twice a week. Preferably someone with teaching experience.',
    category: 'Education',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
    user: mockUsers.find(u => u.id === 'user1'),
    status: 'open',
    compensation: '₹300 per hour',
    distanceMock: '0.8 km away',
    availabilityMock: 'Twice a week'
  },
  {
    id: 'request2',
    userId: 'user2', // Anita P.
    type: 'request',
    title: 'Need to Borrow a Ladder',
    description: 'Looking to borrow an extension ladder for a day to fix some lights. Can pick up and return on the same day.',
    category: 'Lending',
    postalCode: '90211',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(), // 5 hours ago
    user: mockUsers.find(u => u.id === 'user2'),
    status: 'open',
    compensation: 'Borrow for 1 day',
    distanceMock: '1.2 km away',
    availabilityMock: 'Tomorrow'
  },
  {
    id: 'request3',
    userId: 'user3', // Vikram K.
    type: 'request',
    title: 'Grocery Pickup for Elderly',
    description: 'Need someone to pick up groceries for my elderly parents this weekend. List is ready, can pay online.',
    category: 'Errands',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(), // Yesterday
    user: mockUsers.find(u => u.id === 'user3'),
    status: 'open',
    compensation: '₹200 + grocery cost',
    distanceMock: '0.5 km away',
    availabilityMock: 'This weekend'
  },
  {
    id: 'offer1',
    userId: 'user4', // Meera J.
    type: 'offer',
    title: 'English & Hindi Tutor',
    description: 'Experienced language teacher offering lessons for all age groups. Specializing in conversation practice.',
    category: 'Education',
    postalCode: '90212',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    user: mockUsers.find(u => u.id === 'user4'),
    status: 'open',
    compensation: '₹400 per hour',
    distanceMock: '0.3 km away'
  },
  {
    id: 'offer2',
    userId: 'user5', // Ravi K.
    type: 'offer',
    title: 'Electrical Repairs',
    description: 'Certified electrician offering services for home electrical issues. 10+ years of experience.',
    category: 'Repairs',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    user: mockUsers.find(u => u.id === 'user5'),
    status: 'open',
    compensation: '₹500 per hour',
    distanceMock: '1.1 km away'
  },
  {
    id: 'offer3',
    userId: 'user6', // Sanya P.
    type: 'offer',
    title: 'Computer Troubleshooting',
    description: 'IT professional offering help with computer issues, software installation, and basic training.',
    category: 'Tech Help',
    postalCode: '90211',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    user: mockUsers.find(u => u.id === 'user6'),
    status: 'open',
    compensation: '₹350 per hour',
    distanceMock: '0.7 km away'
  },
  {
    id: 'offer4',
    userId: 'user7', // Arjun M.
    type: 'offer',
    title: 'Delivery & Pickup Services',
    description: 'Available for local grocery shopping, food pickups. Fast and reliable.',
    category: 'Errands',
    postalCode: '90212',
    createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
    user: mockUsers.find(u => u.id === 'user7'),
    status: 'open',
    compensation: '₹150 per trip',
    distanceMock: '0.9 km away'
  },
  // Original posts for other pages:
  {
    id: 'post1', // old post1, now for Alice
    userId: 'user1', // Alice for other pages, Rahul S for homepage. This might cause confusion.
                     // Let's assume user1 is Alice W. with Gardening offer, and create new users for homepage.
                     // For simplicity, I'll keep existing IDs and just ensure homepage uses the specifically named users.
    type: 'offer',
    title: 'Weekend Gardening Help',
    description: 'I can help with weeding, planting, and general garden maintenance on Saturdays.',
    category: 'Gardening',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    user: mockUsers.find(u => u.id === 'user1'), // This will be Rahul S. contextually
    status: 'open',
    compensation: 'Volunteer / Barter',
    distanceMock: '1.2 km away'
  },
  {
    id: 'post7', // For post detail page example
    userId: 'user3', // Vikram K.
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
];
