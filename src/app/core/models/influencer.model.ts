export type InfluencerTier = 'nano' | 'micro' | 'mid-tier' | 'macro' | 'celebrity';

export type Niche =
  | 'Fashion'
  | 'Tech'
  | 'Fitness'
  | 'Food'
  | 'Travel'
  | 'Beauty'
  | 'Gaming'
  | 'Lifestyle'
  | 'Crypto'
  | 'Sports'
  | 'Music'
  | 'Art'
  | 'Finance'
  | 'Health'
  | 'Education';

export type CampaignStatus = 'pending' | 'in-progress' | 'completed';

export interface InfluencerStats {
  totalCampaigns: number;
  successRate: number;
  rating: number;
  reach: string;
  engagementRate: number;
  conversionRate: number;
  roi: number;
  profileUrl: string;
  portfolioUrl: string;
}

export interface InfluencerPricing {
  basic: number;
  standard: number;
  premium: number;
}

export interface Influencer {
  id: string;
  name: string;
  photo: string;
  tier: InfluencerTier;
  niche: Niche;
  followers: number;
  engagement: number;
  location: string;
  bio: string;
  pricing: InfluencerPricing;
  portfolio: string[];
  stats: InfluencerStats;
}

export interface Message {
  id: string;
  sender: 'brand' | 'influencer';
  text: string;
  timestamp: string;
}

export interface Campaign {
  id: string;
  name: string;
  brandName: string;
  influencerName: string;
  deliverables: string[];
  deadline: string;
  status: CampaignStatus;
  payment: number;
  messages: Message[];
}
