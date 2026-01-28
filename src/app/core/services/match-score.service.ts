import { Injectable } from '@angular/core';
import { MatchScoreParams, MatchScoreBreakdown } from '../models';

@Injectable({
  providedIn: 'root'
})
export class MatchScoreService {
  calculateMatchScore(params: MatchScoreParams): MatchScoreBreakdown {
    const {
      creatorNiche,
      creatorCountry,
      creatorRating,
      creatorBudgetRange,
      brandNiche,
      brandCountry,
      brandBudget
    } = params;

    // Niche match (0-100)
    let nicheScore = 50; // Base score
    if (brandNiche && creatorNiche) {
      nicheScore = brandNiche.toLowerCase() === creatorNiche.toLowerCase() ? 100 : 30;
    }

    // Location match (0-100)
    let locationScore = 50; // Base score
    if (brandCountry && creatorCountry) {
      const brandCountryLower = brandCountry.toLowerCase();
      const creatorCountryLower = creatorCountry.toLowerCase();

      if (creatorCountryLower.includes(brandCountryLower) ||
          brandCountryLower.includes(creatorCountryLower)) {
        locationScore = 100;
      } else {
        locationScore = 40;
      }
    }

    // Rating score (0-100)
    const ratingScore = Math.min(100, (creatorRating / 5) * 100);

    // Budget match (0-100)
    let budgetScore = 50; // Base score
    if (brandBudget) {
      const { min, max } = creatorBudgetRange;
      if (brandBudget >= min && brandBudget <= max) {
        budgetScore = 100;
      } else if (brandBudget < min) {
        budgetScore = Math.max(20, 100 - ((min - brandBudget) / min) * 100);
      } else {
        budgetScore = Math.max(40, 100 - ((brandBudget - max) / max) * 50);
      }
    }

    // Calculate overall score (weighted average)
    const overall = Math.round(
      (nicheScore * 0.35) +
      (locationScore * 0.2) +
      (ratingScore * 0.25) +
      (budgetScore * 0.2)
    );

    return {
      niche: Math.round(nicheScore),
      location: Math.round(locationScore),
      rating: Math.round(ratingScore),
      budget: Math.round(budgetScore),
      overall: Math.min(100, Math.max(0, overall))
    };
  }

  getMatchLevel(score: number): 'excellent' | 'good' | 'moderate' | 'low' {
    if (score >= 90) return 'excellent';
    if (score >= 70) return 'good';
    if (score >= 50) return 'moderate';
    return 'low';
  }

  getMatchColor(score: number): string {
    if (score >= 90) return '#22c55e'; // Green
    if (score >= 70) return '#84cc16'; // Lime
    if (score >= 50) return '#eab308'; // Yellow
    return '#ef4444'; // Red
  }
}
