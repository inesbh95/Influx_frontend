export interface FilterPresetFilters {
  contentType: string;
  audienceLocation: string;
  platform: string;
  language: string;
  engagementRate: number[];
  rating: string;
  minProjects: number[];
  availableOnly: boolean;
  followerRange: number[];
  verifiedOnly: boolean;
  influencerTier: string;
  priceMin: string;
  priceMax: string;
  collaborationTypes: string[];
}

export interface FilterPreset {
  id: string;
  name: string;
  filters: FilterPresetFilters;
}
