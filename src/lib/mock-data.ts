
import type { User, Post, Review, Category, Sentiment } from '@/types';
import { categories as appCategories } from '@/types';

const rawBaseUsersData: Omit<User, 'averageRating' | 'reviewCount'>[] = [
  {
    id: 'user1',
    name: 'Alice Wonderland',
    avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    dataAiHint: 'profile woman',
    postalCode: '90210',
    bio: 'Loves gardening and helping neighbors. Available on weekends.',
    completionRate: 0.98,
    verified: true,
  },
  {
    id: 'user2',
    name: 'Bob The Builder',
    avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    dataAiHint: 'profile man',
    postalCode: '90211',
    bio: 'Handy with tools and minor home repairs. Quick and reliable.',
    completionRate: 0.92,
    verified: true,
  },
  {
    id: 'user3',
    name: 'Charlie Brown',
    avatarUrl: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
    dataAiHint: 'profile child',
    postalCode: '90210',
    bio: 'Student offering math tutoring for K-8.',
    completionRate: 0.85,
    verified: false,
  },
  { id: 'user4', name: 'Meera J. (Original)', postalCode: '90212', bio: 'Experienced language teacher.', verified: true, completionRate: 0.95, avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026706d', dataAiHint: 'profile woman teacher' },
  { id: 'user5', name: 'Ravi K. (Original)', postalCode: '90210', bio: 'Certified electrician.', verified: true, completionRate: 0.88, avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026707d', dataAiHint: 'profile man worker' },
  { id: 'user6', name: 'Sanya P. (Original)', postalCode: '90211', bio: 'IT professional offering tech help.', verified: true, completionRate: 0.90, avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026708d', dataAiHint: 'profile woman tech' },
  { id: 'user7', name: 'Arjun M. (Original)', postalCode: '90212', bio: 'Fast and reliable delivery services.', verified: true, completionRate: 0.97, avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026709d', dataAiHint: 'profile man delivery' },
];

const rawReviewsData: Omit<Review, 'reviewer'>[] = [
  { id: 'review1', postId: 'post5', reviewerId: 'user1', revieweeId: 'user2', rating: 5, comment: 'Bob was super helpful and his tools were in great condition! Highly recommend.', createdAt: new Date(Date.now() - 86400000 * 1).toISOString(), sentiment: 'positive'},
  { id: 'review2', postId: 'post5', reviewerId: 'user3', revieweeId: 'user2', rating: 4, comment: 'Great service, Bob was friendly. The saw was a bit old but worked fine.', createdAt: new Date(Date.now() - 86400000 * 0.5).toISOString(), sentiment: 'positive'},
  { id: 'review3', postId: 'post1', reviewerId: 'user2', revieweeId: 'user1', rating: 4.0, comment: 'Alice did a wonderful job with the garden. Very knowledgeable.', createdAt: new Date(Date.now() - 86400000 * 1.5).toISOString(), sentiment: 'positive'},
  { id: 'review4', postId: 'post3', reviewerId: 'user1', revieweeId: 'user3', rating: 4.5, comment: 'Charlie was very clear with his request, made the grocery pickup easy!', createdAt: new Date(Date.now() - 86400000 * 0.2).toISOString(), sentiment: 'positive'},
  { id: 'review5', postId: 'post2', reviewerId: 'user1', revieweeId: 'user2', rating: 5.0, comment: 'Bob fixed my fan quickly. Professional service.', createdAt: new Date(Date.now() - 86400000 * 0.8).toISOString(), sentiment: 'positive'},
  { id: 'review6', postId: 'post7', reviewerId: 'user2', revieweeId: 'user3', rating: 2, comment: 'Charlie was late and the couch was heavier than described. Not a great experience.', createdAt: new Date(Date.now() - 86400000 * 0.1).toISOString(), sentiment: 'negative'},
  { id: 'review_mj', postId: 'offer1', reviewerId: 'user2', revieweeId: 'user4', rating: 5.0, comment: 'Meera is an excellent tutor!', createdAt: new Date().toISOString(), sentiment: 'positive' },
  { id: 'review_rk', postId: 'offer2', reviewerId: 'user1', revieweeId: 'user5', rating: 4.5, comment: 'Ravi fixed the wiring perfectly.', createdAt: new Date().toISOString(), sentiment: 'positive' },
  { id: 'review_sp', postId: 'offer3', reviewerId: 'user3', revieweeId: 'user6', rating: 4.0, comment: 'Sanya was very helpful with my computer.', createdAt: new Date().toISOString(), sentiment: 'neutral' },
  { id: 'review_am', postId: 'offer4', reviewerId: 'user1', revieweeId: 'user7', rating: 5.0, comment: 'Arjun delivered on time, great service.', createdAt: new Date().toISOString(), sentiment: 'positive' },
];

export const mockUsers: User[] = rawBaseUsersData.map(baseUser => {
  const user = { ...baseUser };

  if (user.id === 'user1') { user.name = "Rahul S."; }
  if (user.id === 'user2') { user.name = "Anita P."; }
  if (user.id === 'user3') { user.name = "Vikram K."; }
  if (user.id === 'user4') { user.name = "Meera J."; }
  if (user.id === 'user5') { user.name = "Ravi K."; }
  if (user.id === 'user6') { user.name = "Sanya P."; }
  if (user.id === 'user7') { user.name = "Arjun M."; }

  const reviewsForThisUser = rawReviewsData.filter(review => review.revieweeId === user.id);
  const reviewCount = reviewsForThisUser.length;
  let averageRating: number | undefined = undefined;

  if (reviewCount > 0) {
    const totalRating = reviewsForThisUser.reduce((sum, review) => sum + review.rating, 0);
    averageRating = parseFloat((totalRating / reviewCount).toFixed(1));
  }

  if (user.id === 'user1') { averageRating = 4.0; }
  if (user.id === 'user2') { averageRating = 5.0; }
  if (user.id === 'user3') { averageRating = 4.5; }
  if (user.id === 'user4' && averageRating === undefined) { averageRating = 5.0; }
  if (user.id === 'user5' && averageRating === undefined) { averageRating = 4.5; }
  if (user.id === 'user6' && averageRating === undefined) { averageRating = 4.0; }
  if (user.id === 'user7' && averageRating === undefined) { averageRating = 5.0; }

  return {
    ...user,
    averageRating,
    reviewCount,
  };
});

export const mockReviews: Review[] = rawReviewsData.map(rawReview => ({
  ...rawReview,
  reviewer: mockUsers.find(u => u.id === rawReview.reviewerId),
}));

export const mockPosts: Post[] = [
  {
    id: 'request1',
    userId: 'user1',
    type: 'request',
    title: 'Math Tutor Needed for 8th Grade',
    description: 'Looking for someone who can help my son with algebra twice a week. Preferably someone with teaching experience.',
    category: 'Education',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    user: mockUsers.find(u => u.id === 'user1'),
    status: 'open',
    compensation: '₹300 per hour',
    distanceMock: '0.8 km away',
    availabilityMock: 'Twice a week'
  },
  {
    id: 'request2',
    userId: 'user2',
    type: 'request',
    title: 'Need to Borrow a Ladder',
    description: 'Looking to borrow an extension ladder for a day to fix some lights. Can pick up and return on the same day.',
    category: 'Lending',
    postalCode: '90211',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    user: mockUsers.find(u => u.id === 'user2'),
    status: 'open',
    compensation: 'Borrow for 1 day',
    distanceMock: '1.2 km away',
    availabilityMock: 'Tomorrow'
  },
  {
    id: 'request3',
    userId: 'user3',
    type: 'request',
    title: 'Grocery Pickup for Elderly',
    description: 'Need someone to pick up groceries for my elderly parents this weekend. List is ready, can pay online.',
    category: 'Errands',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    user: mockUsers.find(u => u.id === 'user3'),
    status: 'open',
    compensation: '₹200 + grocery cost',
    distanceMock: '0.5 km away',
    availabilityMock: 'This weekend'
  },
  {
    id: 'offer1',
    userId: 'user4',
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
    userId: 'user5',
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
    userId: 'user6',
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
    userId: 'user7',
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
    title: 'Ceiling Fan Installation',
    description: 'Offering help with ceiling fan installation and other small electrical tasks.',
    category: 'Repairs',
    postalCode: '90211',
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    user: mockUsers.find(u => u.id === 'user2'),
    status: 'completed',
    compensation: '₹2500 fixed',
    distanceMock: 'N/A'
  },
  {
    id: 'post5',
    userId: 'user2',
    type: 'offer',
    title: 'Tool Lending - Power Saw',
    description: 'Lending out my hardly used power saw. Available for pickup on weekdays after 6 PM.',
    category: 'Lending',
    postalCode: '90211',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    user: mockUsers.find(u => u.id === 'user2'),
    status: 'open',
    compensation: '₹500 deposit (Free to borrow)',
    distanceMock: '1.0 km away'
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
];

    