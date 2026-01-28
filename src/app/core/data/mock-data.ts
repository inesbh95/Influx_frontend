import { Influencer, Campaign } from '../models';

export const MOCK_INFLUENCERS: Influencer[] = [
  {
    id: '1',
    name: 'Emma Chen',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    tier: 'micro',
    niche: 'Fashion',
    followers: 45000,
    engagement: 4.8,
    location: 'New York, USA',
    bio: 'Fashion enthusiast sharing daily style inspiration and sustainable fashion tips.',
    pricing: { basic: 500, standard: 800, premium: 1200 },
    portfolio: [
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=400&fit=crop'
    ],
    stats: {
      totalCampaigns: 47,
      successRate: 94,
      rating: 4.7,
      reach: '45K-60K',
      engagementRate: 4.8,
      conversionRate: 3.5,
      roi: 4.2,
      profileUrl: 'https://instagram.com/emmachen',
      portfolioUrl: 'https://emmachen.com/portfolio'
    }
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    tier: 'mid-tier',
    niche: 'Tech',
    followers: 120000,
    engagement: 5.2,
    location: 'San Francisco, USA',
    bio: 'Tech reviewer and gadget enthusiast. Honest reviews and tech tips.',
    pricing: { basic: 1500, standard: 2500, premium: 4000 },
    portfolio: [
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop'
    ],
    stats: {
      totalCampaigns: 89,
      successRate: 96,
      rating: 4.5,
      reach: '120K-150K',
      engagementRate: 5.2,
      conversionRate: 4.1,
      roi: 5.3,
      profileUrl: 'https://youtube.com/@marcusjohnson',
      portfolioUrl: 'https://marcusjohnson.tech/work'
    }
  },
  {
    id: '3',
    name: 'Sofia Martinez',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    tier: 'nano',
    niche: 'Fitness',
    followers: 8500,
    engagement: 6.1,
    location: 'Miami, USA',
    bio: 'Certified fitness trainer helping people achieve their wellness goals.',
    pricing: { basic: 200, standard: 350, premium: 500 },
    portfolio: [
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=400&fit=crop'
    ],
    stats: {
      totalCampaigns: 32,
      successRate: 91,
      rating: 4.8,
      reach: '8.5K-12K',
      engagementRate: 6.1,
      conversionRate: 5.2,
      roi: 3.8,
      profileUrl: 'https://instagram.com/sofiafitness',
      portfolioUrl: 'https://sofiamartinez.fit/portfolio'
    }
  },
  {
    id: '4',
    name: 'David Kim',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    tier: 'micro',
    niche: 'Food',
    followers: 52000,
    engagement: 5.5,
    location: 'Los Angeles, USA',
    bio: 'Food blogger exploring the best eats in LA and beyond.',
    pricing: { basic: 600, standard: 900, premium: 1400 },
    portfolio: [
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=400&fit=crop'
    ],
    stats: {
      totalCampaigns: 56,
      successRate: 93,
      rating: 4.3,
      reach: '52K-70K',
      engagementRate: 5.5,
      conversionRate: 3.9,
      roi: 4.5,
      profileUrl: 'https://instagram.com/davidkimfood',
      portfolioUrl: 'https://davidkim.food/work'
    }
  },
  {
    id: '5',
    name: 'Olivia Brown',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    tier: 'mid-tier',
    niche: 'Travel',
    followers: 95000,
    engagement: 4.9,
    location: 'London, UK',
    bio: 'Travel photographer capturing hidden gems around the world.',
    pricing: { basic: 1200, standard: 2000, premium: 3500 },
    portfolio: [
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&h=400&fit=crop'
    ],
    stats: {
      totalCampaigns: 73,
      successRate: 95,
      rating: 4.6,
      reach: '95K-120K',
      engagementRate: 4.9,
      conversionRate: 4.3,
      roi: 4.9,
      profileUrl: 'https://instagram.com/oliviatravel',
      portfolioUrl: 'https://oliviabrown.travel/portfolio'
    }
  },
  {
    id: '6',
    name: 'Aisha Patel',
    photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop',
    tier: 'nano',
    niche: 'Beauty',
    followers: 12000,
    engagement: 7.2,
    location: 'Toronto, Canada',
    bio: 'Makeup artist sharing beauty tips and product reviews.',
    pricing: { basic: 250, standard: 400, premium: 600 },
    portfolio: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=400&fit=crop'
    ],
    stats: {
      totalCampaigns: 41,
      successRate: 92,
      rating: 3.9,
      reach: '12K-18K',
      engagementRate: 7.2,
      conversionRate: 4.7,
      roi: 4.1,
      profileUrl: 'https://instagram.com/aishabeauty',
      portfolioUrl: 'https://aishapatel.beauty/work'
    }
  },
  {
    id: '7',
    name: 'Jake Wilson',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    tier: 'micro',
    niche: 'Gaming',
    followers: 68000,
    engagement: 5.8,
    location: 'Austin, USA',
    bio: 'Gaming content creator and esports enthusiast.',
    pricing: { basic: 700, standard: 1100, premium: 1800 },
    portfolio: [
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=400&fit=crop'
    ],
    stats: {
      totalCampaigns: 64,
      successRate: 94,
      rating: 4.4,
      reach: '68K-85K',
      engagementRate: 5.8,
      conversionRate: 4.0,
      roi: 4.7,
      profileUrl: 'https://twitch.tv/jakewilson',
      portfolioUrl: 'https://jakewilson.gg/portfolio'
    }
  },
  {
    id: '8',
    name: 'Lily Zhang',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
    tier: 'mid-tier',
    niche: 'Lifestyle',
    followers: 110000,
    engagement: 5.0,
    location: 'Singapore',
    bio: 'Lifestyle blogger sharing daily inspiration and wellness tips.',
    pricing: { basic: 1400, standard: 2300, premium: 3800 },
    portfolio: [
      'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop'
    ],
    stats: {
      totalCampaigns: 82,
      successRate: 95,
      rating: 4.2,
      reach: '110K-135K',
      engagementRate: 5.0,
      conversionRate: 3.8,
      roi: 4.6,
      profileUrl: 'https://instagram.com/lilyzhang',
      portfolioUrl: 'https://lilyzhang.life/portfolio'
    }
  },
  {
    id: '9',
    name: 'Alex Rivera',
    photo: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop',
    tier: 'mid-tier',
    niche: 'Crypto',
    followers: 135000,
    engagement: 5.4,
    location: 'Dubai, UAE',
    bio: 'Crypto analyst and blockchain educator simplifying Web3 for everyone.',
    pricing: { basic: 1600, standard: 2700, premium: 4200 },
    portfolio: [
      'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=400&h=400&fit=crop'
    ],
    stats: {
      totalCampaigns: 78,
      successRate: 96,
      rating: 4.5,
      reach: '135K-170K',
      engagementRate: 5.4,
      conversionRate: 4.5,
      roi: 5.1,
      profileUrl: 'https://twitter.com/alexcrypto',
      portfolioUrl: 'https://alexrivera.crypto/work'
    }
  },
  {
    id: '10',
    name: 'Sarah Thompson',
    photo: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop',
    tier: 'nano',
    niche: 'Sports',
    followers: 15000,
    engagement: 6.8,
    location: 'Melbourne, Australia',
    bio: 'Professional athlete and sports coach inspiring active lifestyles.',
    pricing: { basic: 300, standard: 500, premium: 750 },
    portfolio: [
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&h=400&fit=crop'
    ],
    stats: {
      totalCampaigns: 38,
      successRate: 93,
      rating: 3.8,
      reach: '15K-22K',
      engagementRate: 6.8,
      conversionRate: 5.1,
      roi: 4.3,
      profileUrl: 'https://instagram.com/sarahsports',
      portfolioUrl: 'https://sarahthompson.sport/portfolio'
    }
  },
  {
    id: '11',
    name: 'Carlos Mendez',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    tier: 'micro',
    niche: 'Music',
    followers: 72000,
    engagement: 5.6,
    location: 'Barcelona, Spain',
    bio: 'Music producer and DJ sharing beats and production tutorials.',
    pricing: { basic: 800, standard: 1300, premium: 2000 },
    portfolio: [
      'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=400&fit=crop'
    ],
    stats: {
      totalCampaigns: 59,
      successRate: 94,
      rating: 4.6,
      reach: '72K-90K',
      engagementRate: 5.6,
      conversionRate: 4.2,
      roi: 4.8,
      profileUrl: 'https://soundcloud.com/carlosmendez',
      portfolioUrl: 'https://carlosmendez.music/work'
    }
  },
  {
    id: '12',
    name: 'Nina Kowalski',
    photo: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=400&fit=crop',
    tier: 'nano',
    niche: 'Art',
    followers: 9500,
    engagement: 7.5,
    location: 'Berlin, Germany',
    bio: 'Digital artist creating stunning visual art and NFT collections.',
    pricing: { basic: 220, standard: 380, premium: 550 },
    portfolio: [
      'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=400&fit=crop'
    ],
    stats: {
      totalCampaigns: 29,
      successRate: 90,
      rating: 3.7,
      reach: '9.5K-14K',
      engagementRate: 7.5,
      conversionRate: 5.8,
      roi: 3.9,
      profileUrl: 'https://instagram.com/ninaart',
      portfolioUrl: 'https://ninakowalski.art/portfolio'
    }
  },
  {
    id: '13',
    name: 'Ryan Foster',
    photo: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=400&fit=crop',
    tier: 'mid-tier',
    niche: 'Finance',
    followers: 145000,
    engagement: 4.7,
    location: 'New York, USA',
    bio: 'Financial advisor helping millennials build wealth and invest smart.',
    pricing: { basic: 1700, standard: 2900, premium: 4500 },
    portfolio: [
      'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=400&fit=crop'
    ],
    stats: {
      totalCampaigns: 91,
      successRate: 97,
      rating: 4.3,
      reach: '145K-180K',
      engagementRate: 4.7,
      conversionRate: 3.9,
      roi: 5.4,
      profileUrl: 'https://linkedin.com/in/ryanfoster',
      portfolioUrl: 'https://ryanfoster.finance/work'
    }
  },
  {
    id: '14',
    name: 'Priya Sharma',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    tier: 'micro',
    niche: 'Health',
    followers: 58000,
    engagement: 5.9,
    location: 'Mumbai, India',
    bio: 'Nutritionist and wellness coach promoting holistic health.',
    pricing: { basic: 650, standard: 1000, premium: 1500 },
    portfolio: [
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop'
    ],
    stats: {
      totalCampaigns: 52,
      successRate: 94,
      rating: 4.4,
      reach: '58K-75K',
      engagementRate: 5.9,
      conversionRate: 4.4,
      roi: 4.6,
      profileUrl: 'https://instagram.com/priyahealth',
      portfolioUrl: 'https://priyasharma.health/portfolio'
    }
  },
  {
    id: '15',
    name: 'Tom Anderson',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
    tier: 'nano',
    niche: 'Education',
    followers: 11000,
    engagement: 6.9,
    location: 'Seattle, USA',
    bio: 'Teacher creating engaging educational content for students.',
    pricing: { basic: 280, standard: 450, premium: 650 },
    portfolio: [
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=400&fit=crop'
    ],
    stats: {
      totalCampaigns: 35,
      successRate: 92,
      rating: 3.6,
      reach: '11K-16K',
      engagementRate: 6.9,
      conversionRate: 5.3,
      roi: 4.0,
      profileUrl: 'https://youtube.com/@tomteaches',
      portfolioUrl: 'https://tomanderson.edu/work'
    }
  }
];

export const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: '1',
    name: 'Spring Collection Launch',
    brandName: 'StyleCo',
    influencerName: 'Emma Chen',
    deliverables: ['3 Instagram posts', '5 Instagram stories', '1 Reel'],
    deadline: '2025-11-15',
    status: 'in-progress',
    payment: 800,
    messages: [
      {
        id: 'm1',
        sender: 'brand',
        text: 'Hi Emma! Excited to work with you on our spring collection.',
        timestamp: '2025-10-20T10:00:00Z'
      },
      {
        id: 'm2',
        sender: 'influencer',
        text: 'Thank you! I love the pieces. Will start creating content this week.',
        timestamp: '2025-10-20T14:30:00Z'
      }
    ]
  },
  {
    id: '2',
    name: 'Smartwatch Review',
    brandName: 'TechGear',
    influencerName: 'Marcus Johnson',
    deliverables: ['1 YouTube video', '3 Instagram posts', 'Blog review'],
    deadline: '2025-11-20',
    status: 'pending',
    payment: 2500,
    messages: [
      {
        id: 'm3',
        sender: 'brand',
        text: 'Looking forward to your honest review of our new smartwatch!',
        timestamp: '2025-10-25T09:00:00Z'
      }
    ]
  },
  {
    id: '3',
    name: 'Fitness Challenge',
    brandName: 'FitLife',
    influencerName: 'Sofia Martinez',
    deliverables: ['30-day challenge series', '10 Instagram posts', '20 stories'],
    deadline: '2025-10-30',
    status: 'completed',
    payment: 500,
    messages: [
      {
        id: 'm4',
        sender: 'influencer',
        text: 'Challenge completed! All content is live.',
        timestamp: '2025-10-28T16:00:00Z'
      },
      {
        id: 'm5',
        sender: 'brand',
        text: 'Amazing work! The engagement has been fantastic.',
        timestamp: '2025-10-29T10:00:00Z'
      }
    ]
  }
];

export const NICHES: string[] = [
  'Fashion',
  'Tech',
  'Fitness',
  'Food',
  'Travel',
  'Beauty',
  'Gaming',
  'Lifestyle',
  'Crypto',
  'Sports',
  'Music',
  'Art',
  'Finance',
  'Health',
  'Education'
];

export const PLATFORMS: string[] = [
  'instagram',
  'tiktok',
  'youtube',
  'twitch',
  'linkedin',
  'x'
];

export const LANGUAGES: string[] = [
  'en',
  'es',
  'fr',
  'de',
  'it',
  'pt',
  'zh',
  'ja',
  'ko'
];

export const COLLABORATION_TYPES: string[] = [
  'Stories',
  'Instagram Posts',
  'TikTok Videos',
  'Reels',
  'YouTube Videos',
  'Sponsored Posts',
  'Product Reviews'
];

export const LOCATION_SUGGESTIONS: string[] = [
  'North America',
  'Europe',
  'Asia',
  'Africa',
  'South America',
  'Oceania',
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'Germany',
  'France',
  'Spain',
  'Italy',
  'Netherlands',
  'India',
  'Singapore',
  'UAE',
  'Brazil',
  'Mexico',
  'Japan',
  'South Korea',
  'China'
];
