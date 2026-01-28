export interface MatchScoreParams {
  creatorNiche: string;
  creatorCountry: string;
  creatorRating: number;
  creatorBudgetRange: { min: number; max: number };
  brandNiche?: string;
  brandCountry?: string;
  brandBudget?: number;
}

export interface MatchScoreBreakdown {
  niche: number;
  location: number;
  rating: number;
  budget: number;
  overall: number;
}
