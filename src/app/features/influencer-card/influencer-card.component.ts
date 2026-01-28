import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Influencer } from '@core/models';
import { FavouritesService, MatchScoreService } from '@core/services';
import { CardComponent, BadgeComponent, ButtonComponent, MatchScoreBadgeComponent } from '@shared/components';

@Component({
  selector: 'app-influencer-card',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    CardComponent,
    BadgeComponent,
    ButtonComponent,
    MatchScoreBadgeComponent
  ],
  template: `
    <app-card [hoverable]="true" [selected]="selected" (click)="onCardClick()">
      <div class="card-inner">
        <!-- Online indicator -->
        @if (showOnlineStatus && isOnline) {
          <div class="online-indicator" title="Online now">
            <div class="online-dot"></div>
            <div class="online-ping"></div>
          </div>
        }

        <!-- Match Score Badge -->
        @if (showMatchScore) {
          <div class="match-badge-container">
            <app-match-score-badge
              [score]="matchScore.overall"
              [breakdown]="matchScore"
              size="sm"
            />
          </div>
        }

        <!-- Favourite Button -->
        <button
          class="favourite-btn"
          [class.is-favourite]="isFavourite"
          (click)="onFavouriteClick($event)"
          [title]="isFavourite ? 'Remove from favourites' : 'Add to favourites'"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="heart-icon">
            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
          </svg>
        </button>

        <!-- Profile Image -->
        <div class="profile-section">
          <img
            [src]="influencer.photo"
            [alt]="influencer.name"
            class="profile-image"
          />
        </div>

        <!-- Info Section -->
        <div class="info-section">
          <h3 class="influencer-name">{{ influencer.name }}</h3>
          <app-badge variant="secondary">{{ influencer.niche }}</app-badge>
        </div>

        <!-- Rating -->
        <div class="rating-section">
          @for (star of [1,2,3,4,5]; track star) {
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              [class.star-filled]="star <= 4"
              [class.star-empty]="star > 4"
              class="star-icon"
            >
              <path d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" />
            </svg>
          }
          <span class="rating-value">({{ influencer.engagement }})</span>
        </div>

        <!-- Stats -->
        <div class="stats-section">
          <div class="stat-row">
            <span class="stat-label">Followers:</span>
            <span class="stat-value">{{ formatFollowers(influencer.followers) }}</span>
          </div>
          <div class="stat-row">
            <span class="stat-label">Engagement:</span>
            <span class="stat-value">{{ influencer.engagement }}%</span>
          </div>
          <div class="stat-row">
            <span class="stat-label">Projects:</span>
            <span class="stat-value">{{ influencer.stats.totalCampaigns }}</span>
          </div>
          <div class="stat-row">
            <span class="stat-label">From:</span>
            <span class="stat-value">\${{ influencer.pricing.basic }}</span>
          </div>
        </div>

        <!-- Action Button -->
        <app-button [fullWidth]="true" (onClick)="onViewProfile($event)">
          View Profile
        </app-button>
      </div>
    </app-card>
  `,
  styles: [`
    :host {
      display: block;
    }

    .card-inner {
      padding: 1.5rem;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 1rem;
    }

    .online-indicator {
      position: absolute;
      top: 1rem;
      left: 1rem;
      z-index: 10;
    }

    .online-dot {
      width: 0.75rem;
      height: 0.75rem;
      background: #22c55e;
      border-radius: 50%;
    }

    .online-ping {
      position: absolute;
      top: 0;
      left: 0;
      width: 0.75rem;
      height: 0.75rem;
      background: #22c55e;
      border-radius: 50%;
      animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
    }

    @keyframes ping {
      75%, 100% {
        transform: scale(2);
        opacity: 0;
      }
    }

    .match-badge-container {
      position: absolute;
      top: 1rem;
      right: 1rem;
      z-index: 10;
    }

    .favourite-btn {
      position: absolute;
      top: 1rem;
      left: 1rem;
      z-index: 10;
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
      border-radius: 50%;
      transition: background 0.2s ease;
    }

    .favourite-btn:hover {
      background: rgba(140, 93, 252, 0.2);
    }

    .heart-icon {
      width: 1.25rem;
      height: 1.25rem;
      color: rgba(255, 255, 255, 0.6);
      transition: color 0.2s ease;
    }

    .favourite-btn:hover .heart-icon {
      color: white;
    }

    .favourite-btn.is-favourite .heart-icon {
      color: #ef4444;
    }

    .profile-section {
      margin-top: 1rem;
    }

    .profile-image {
      width: 6rem;
      height: 6rem;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid rgba(140, 93, 252, 0.3);
    }

    .info-section {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
    }

    .influencer-name {
      margin: 0;
      font-size: 1.125rem;
      font-weight: 600;
      color: white;
    }

    .rating-section {
      display: flex;
      align-items: center;
      gap: 0.125rem;
    }

    .star-icon {
      width: 1rem;
      height: 1rem;
    }

    .star-filled {
      fill: #facc15;
      color: #facc15;
    }

    .star-empty {
      fill: #4b5563;
      color: #4b5563;
    }

    .rating-value {
      margin-left: 0.25rem;
      font-size: 0.875rem;
      color: #9ca3af;
    }

    .stats-section {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      font-size: 0.875rem;
    }

    .stat-row {
      display: flex;
      justify-content: space-between;
    }

    .stat-label {
      color: #9ca3af;
    }

    .stat-value {
      color: white;
      font-weight: 500;
    }
  `]
})
export class InfluencerCardComponent {
  @Input({ required: true }) influencer!: Influencer;
  @Input() showOnlineStatus = false;
  @Input() showMatchScore = false;
  @Input() selected = false;
  @Input() brandFilters?: {
    niche?: string;
    country?: string;
    budget?: number;
  };

  @Output() viewProfile = new EventEmitter<Influencer>();
  @Output() cardClick = new EventEmitter<Influencer>();

  private favouritesService = inject(FavouritesService);
  private matchScoreService = inject(MatchScoreService);

  isOnline = Math.random() < 0.3;

  get isFavourite(): boolean {
    return this.favouritesService.isFavourite(this.influencer.id);
  }

  get matchScore() {
    return this.matchScoreService.calculateMatchScore({
      creatorNiche: this.influencer.niche,
      creatorCountry: this.influencer.location.split(',').pop()?.trim() || this.influencer.location,
      creatorRating: this.influencer.stats.rating,
      creatorBudgetRange: {
        min: this.influencer.pricing.basic,
        max: this.influencer.pricing.premium
      },
      brandNiche: this.brandFilters?.niche,
      brandCountry: this.brandFilters?.country,
      brandBudget: this.brandFilters?.budget
    });
  }

  formatFollowers(count: number): string {
    return `${(count / 1000).toFixed(1)}K`;
  }

  onFavouriteClick(event: Event): void {
    event.stopPropagation();
    this.favouritesService.toggleFavourite(this.influencer.id);
  }

  onViewProfile(event: Event): void {
    event.stopPropagation();
    this.viewProfile.emit(this.influencer);
  }

  onCardClick(): void {
    this.cardClick.emit(this.influencer);
  }
}
