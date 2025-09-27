
import type { User, Post, Review, Category, Sentiment } from '@/types';

// Let's create a more diverse and realistic set of mock users.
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
      phone: '123-456-7890',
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
      phone: '123-456-7891',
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
      phone: '123-456-7892',
    },
    {
        id: 'user4',
        name: 'Diana Prince',
        avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026705d',
        dataAiHint: 'profile woman hero',
        postalCode: '90212',
        bio: 'Animal lover and experienced pet sitter. Very responsible.',
        completionRate: 1.0,
        verified: true,
        phone: '123-456-7893',
    },
     {
        id: 'user5',
        name: 'Ethan Hunt',
        postalCode: '90210',
        bio: 'Tech enthusiast, can help with computer setups and troubleshooting.',
        verified: false,
        completionRate: 0.90,
    },
    {
      id: 'rahul',
      name: 'Rahul S.',
      avatarUrl: 'https://i.pravatar.cc/150?u=rahul',
      dataAiHint: 'profile man beard',
      postalCode: '90210',
      bio: 'Experienced tutor specializing in Mathematics.',
      verified: true,
      completionRate: 0.95,
      phone: '123-456-7894',
    },
     {
      id: 'anita',
      name: 'Anita P.',
      avatarUrl: 'https://i.pravatar.cc/150?u=anita',
      dataAiHint: 'profile woman blonde',
      postalCode: '90210',
      bio: 'Happy to lend a hand (or a tool!) to my neighbors.',
      verified: true,
      completionRate: 0.99,
      phone: '123-456-7895',
    }
];


// Reviews will now be used to calculate average ratings for users.
const rawReviewsData: Omit<Review, 'reviewer'>[] = [
    { id: 'review1', postId: 'post5', reviewerId: 'user1', revieweeId: 'user2', rating: 5, comment: 'Bob was super helpful and his tools were in great condition! Highly recommend.', createdAt: new Date(Date.now() - 86400000 * 1).toISOString()},
    { id: 'review2', postId: 'post5', reviewerId: 'user3', revieweeId: 'user2', rating: 4, comment: 'Great service, Bob was friendly. The saw was a bit old but worked fine.', createdAt: new Date(Date.now() - 86400000 * 0.5).toISOString()},
    { id: 'review3', postId: 'post1', reviewerId: 'user2', revieweeId: 'user1', rating: 4.5, comment: 'Alice did a wonderful job with the garden. Very knowledgeable.', createdAt: new Date(Date.now() - 86400000 * 1.5).toISOString()},
    { id: 'review4', postId: 'post3', reviewerId: 'user1', revieweeId: 'user3', rating: 5, comment: 'Charlie was very clear with his request, made the grocery pickup easy!', createdAt: new Date(Date.now() - 86400000 * 0.2).toISOString()},
    { id: 'review5', postId: 'post2', reviewerId: 'user2', revieweeId: 'user1', rating: 5, comment: 'Bob fixed my fan quickly. Professional service.', createdAt: new Date(Date.now() - 86400000 * 0.8).toISOString()},
    { id: 'review6', postId: 'post7', reviewerId: 'user2', revieweeId: 'user3', rating: 2, comment: 'Charlie was late and the couch was heavier than described. Not a great experience.', createdAt: new Date(Date.now() - 86400000 * 0.1).toISOString()},
    { id: 'review7', postId: 'post-rahul', reviewerId: 'user1', revieweeId: 'rahul', rating: 3.5, comment: 'Good tutor, but was a bit late.', createdAt: new Date(Date.now() - 86400000 * 2).toISOString()},
    { id: 'review8', postId: 'post-anita', reviewerId: 'user2', revieweeId: 'anita', rating: 5, comment: 'Anita was a lifesaver! The ladder was perfect.', createdAt: new Date(Date.now() - 86400000 * 3).toISOString()}
];


// Calculate average rating and review count for each user
export const mockUsers: User[] = rawBaseUsersData.map(baseUser => {
    const reviewsForThisUser = rawReviewsData.filter(review => review.revieweeId === baseUser.id);
    const reviewCount = reviewsForThisUser.length;
    
    let averageRating: number | undefined = undefined;
    if (reviewCount > 0) {
        const totalRating = reviewsForThisUser.reduce((sum, review) => sum + review.rating, 0);
        averageRating = parseFloat((totalRating / reviewCount).toFixed(1));
    }
    
    return {
        ...baseUser,
        averageRating,
        reviewCount,
    };
});


const userMap = new Map(mockUsers.map(user => [user.id, user]));

export const mockReviews: Review[] = rawReviewsData.map(rawReview => ({
  ...rawReview,
  reviewer: userMap.get(rawReview.reviewerId),
}));


// Posts data
const rawPostsData: Omit<Post, 'user'>[] = [
    {
    id: 'post-rahul',
    userId: 'rahul',
    type: 'request',
    title: 'Math Tutor Needed for 8th Grade',
    description: 'Looking for someone who can help my son with algebra twice a week. Preferably someone with teaching experience.',
    category: 'Tutoring',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
    status: 'open',
    compensation: '₹300 per hour',
    scheduledTime: 'Twice a week' // Not a date, but a string for display
  },
  {
    id: 'post-anita',
    userId: 'anita',
    type: 'request',
    title: 'Need to Borrow a Ladder',
    description: 'Looking to borrow an extension ladder for a day to fix some lights. Can pick up and return on the same day.',
    category: 'Lending',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(), // 5 hours ago
    status: 'open',
    compensation: 'Borrow for 1 day',
    scheduledTime: new Date(Date.now() + 86400000).toISOString() // Tomorrow
  },
  {
    id: 'post1', 
    userId: 'user1',
    type: 'offer',
    title: 'Weekend Gardening Help',
    description: 'I can help with weeding, planting, and general garden maintenance on Saturdays.',
    category: 'Gardening',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
    status: 'open',
    compensation: 'Volunteer / Barter'
  },
   {
    id: 'post2',
    userId: 'user2',
    type: 'offer',
    title: 'Ceiling Fan Installation',
    description: 'Offering help with ceiling fan installation and other small electrical tasks.',
    category: 'Repairs',
    postalCode: '90211',
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(), // 4 days ago
    status: 'completed',
    compensation: '₹2500 fixed'
  },
  {
    id: 'post3',
    userId: 'user3',
    type: 'request',
    title: 'Grocery Pickup for Elderly',
    description: 'Need someone to pick up groceries for my elderly parents this weekend. List is ready, can pay online.',
    category: 'Errands',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
    status: 'open',
    compensation: '₹200 + grocery cost'
  },
  {
    id: 'post4',
    userId: 'user4',
    type: 'offer',
    title: 'Dog Walking Service',
    description: 'Available for morning and evening dog walks in the Beverly Hills area. I love all dogs!',
    category: 'Pet Care',
    postalCode: '90212',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    status: 'open',
    compensation: '₹400 per walk'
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
    status: 'open',
    compensation: '₹500 deposit (Free to borrow)'
  },
  {
    id: 'post6',
    userId: 'user5',
    type: 'request',
    title: 'Need help setting up a new router',
    description: 'My new internet router arrived and I\'m having trouble configuring it. Looking for some tech help.',
    category: 'Tech Help',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(), // 5 hours ago
    status: 'open',
    compensation: 'A box of cookies'
  },
  {
    id: 'post7',
    userId: 'user3',
    type: 'request',
    title: 'Help Moving a Couch',
    description: 'Need an extra pair of hands to move a couch into my apartment on Saturday morning.',
    category: 'Moving',
    postalCode: '90210',
    createdAt: new Date(Date.now() - 86400000 * 0.5).toISOString(), // 12 hours ago
    status: 'open',
    scheduledTime: new Date(Date.now() + 86400000 * 1.5).toISOString(), // In 1.5 days
    compensation: 'Pizza & gratitude!'
  }
].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

// Attach the full user object to each post
export const mockPosts: Post[] = rawPostsData.map(post => ({
  ...post,
  user: userMap.get(post.userId),
}));
