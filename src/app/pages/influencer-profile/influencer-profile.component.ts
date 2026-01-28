import { Component, Input, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { MOCK_INFLUENCERS } from '@core/data/mock-data';
import { Influencer } from '@core/models';
import { FavouritesService } from '@core/services';

import { NavbarComponent, FooterComponent } from '@app/layout';
import { ButtonComponent, CardComponent, BadgeComponent } from '@shared/components';

@Component({
  selector: 'app-influencer-profile',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    FooterComponent,
    ButtonComponent,
    CardComponent,
    BadgeComponent
  ],
  template: `
    <div class="page-container">
      <app-navbar [isLoggedIn]="true" userName="FitZone Athletics" />

      @if (influencer) {
        <main class="main-content">
          <!-- Header Section -->
          <div class="profile-header">
            <div class="profile-info">
              <img [src]="influencer.photo" [alt]="influencer.name" class="profile-image" />
              <div class="profile-details">
                <div class="name-row">
                  <h1>{{ influencer.name }}</h1>
                  <button
                    class="favourite-btn"
                    [class.is-favourite]="isFavourite"
                    (click)="toggleFavourite()"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="heart-icon">
                      <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z"/>
                    </svg>
                  </button>
                </div>
                <div class="tags-row">
                  <app-badge [tier]="influencer.tier">{{ influencer.tier }}</app-badge>
                  <app-badge variant="secondary">{{ influencer.niche }}</app-badge>
                </div>
                <p class="location">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="location-icon">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  {{ influencer.location }}
                </p>
                <p class="bio">{{ influencer.bio }}</p>
              </div>
            </div>

            <div class="action-buttons">
              <app-button size="lg">Book Now</app-button>
              <app-button variant="outline" size="lg">Send Message</app-button>
            </div>
          </div>

          <div class="content-grid">
            <!-- Stats Section -->
            <app-card>
              <div class="card-inner">
                <h2 class="section-title">Performance Stats</h2>
                <div class="stats-grid">
                  <div class="stat-item">
                    <span class="stat-value">{{ formatNumber(influencer.followers) }}</span>
                    <span class="stat-label">Followers</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-value">{{ influencer.engagement }}%</span>
                    <span class="stat-label">Engagement Rate</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-value">{{ influencer.stats.totalCampaigns }}</span>
                    <span class="stat-label">Total Campaigns</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-value">{{ influencer.stats.successRate }}%</span>
                    <span class="stat-label">Success Rate</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-value">{{ influencer.stats.roi }}x</span>
                    <span class="stat-label">Avg. ROI</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-value">{{ influencer.stats.rating }}</span>
                    <span class="stat-label">Rating</span>
                  </div>
                </div>
              </div>
            </app-card>

            <!-- Pricing Section -->
            <app-card>
              <div class="card-inner">
                <h2 class="section-title">Pricing Packages</h2>
                <div class="pricing-options">
                  <div class="pricing-card">
                    <h3>Basic</h3>
                    <p class="price">\${{ influencer.pricing.basic }}</p>
                    <p class="price-desc">Single post or story</p>
                    <app-button variant="outline" [fullWidth]="true">Select</app-button>
                  </div>
                  <div class="pricing-card featured">
                    <div class="featured-badge">Popular</div>
                    <h3>Standard</h3>
                    <p class="price">\${{ influencer.pricing.standard }}</p>
                    <p class="price-desc">Post + stories combo</p>
                    <app-button [fullWidth]="true">Select</app-button>
                  </div>
                  <div class="pricing-card">
                    <h3>Premium</h3>
                    <p class="price">\${{ influencer.pricing.premium }}</p>
                    <p class="price-desc">Full campaign package</p>
                    <app-button variant="outline" [fullWidth]="true">Select</app-button>
                  </div>
                </div>
              </div>
            </app-card>

            <!-- Portfolio Section -->
            <app-card>
              <div class="card-inner">
                <h2 class="section-title">Portfolio</h2>
                <div class="portfolio-grid">
                  @for (image of influencer.portfolio; track $index) {
                    <div class="portfolio-item">
                      <img [src]="image" [alt]="'Portfolio ' + ($index + 1)" />
                    </div>
                  }
                </div>
              </div>
            </app-card>
          </div>
        </main>
      } @else {
        <main class="main-content">
          <app-card>
            <div class="not-found">
              <h2>Influencer not found</h2>
              <p>The influencer you're looking for doesn't exist.</p>
              <app-button (onClick)="navigateToDiscover()">
                Back to Discover
              </app-button>
            </div>
          </app-card>
        </main>
      }

      <app-footer />
    </div>
  `,
  styles: [`
    .page-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      background: #1a0e37;
    }

    .main-content {
      flex: 1;
      max-width: 1280px;
      margin: 0 auto;
      padding: 2rem;
      width: 100%;
    }

    .profile-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 2rem;
      padding: 2rem;
      background: linear-gradient(to bottom right, rgba(42, 26, 74, 0.8), rgba(26, 14, 55, 0.8));
      border: 1px solid rgba(140, 93, 252, 0.2);
      border-radius: 0.75rem;
    }

    .profile-info {
      display: flex;
      gap: 2rem;
    }

    .profile-image {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      object-fit: cover;
      border: 4px solid rgba(140, 93, 252, 0.5);
    }

    .profile-details {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .name-row {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .name-row h1 {
      margin: 0;
      font-size: 2rem;
      font-weight: 700;
      color: white;
    }

    .favourite-btn {
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
    }

    .heart-icon {
      width: 1.5rem;
      height: 1.5rem;
      color: rgba(255, 255, 255, 0.5);
      transition: color 0.2s ease;
    }

    .favourite-btn:hover .heart-icon {
      color: white;
    }

    .favourite-btn.is-favourite .heart-icon {
      color: #ef4444;
    }

    .tags-row {
      display: flex;
      gap: 0.5rem;
    }

    .location {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      color: #9ca3af;
      font-size: 0.875rem;
      margin: 0;
    }

    .location-icon {
      width: 1rem;
      height: 1rem;
      stroke-width: 2;
    }

    .bio {
      color: #9ca3af;
      max-width: 500px;
      margin: 0;
    }

    .action-buttons {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .content-grid {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .card-inner {
      padding: 1.5rem;
    }

    .section-title {
      font-size: 1.25rem;
      font-weight: 600;
      color: white;
      margin: 0 0 1.5rem;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 1.5rem;
    }

    .stat-item {
      text-align: center;
    }

    .stat-value {
      display: block;
      font-size: 1.5rem;
      font-weight: 700;
      color: white;
    }

    .stat-label {
      display: block;
      font-size: 0.75rem;
      color: #9ca3af;
      margin-top: 0.25rem;
    }

    .pricing-options {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }

    .pricing-card {
      position: relative;
      padding: 1.5rem;
      background: rgba(26, 14, 55, 0.5);
      border: 1px solid rgba(140, 93, 252, 0.2);
      border-radius: 0.75rem;
      text-align: center;
    }

    .pricing-card.featured {
      border-color: #8c5dfc;
      background: rgba(140, 93, 252, 0.1);
    }

    .featured-badge {
      position: absolute;
      top: -0.75rem;
      left: 50%;
      transform: translateX(-50%);
      padding: 0.25rem 0.75rem;
      background: linear-gradient(to right, #8c5dfc, #a449ff);
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 600;
      color: white;
    }

    .pricing-card h3 {
      font-size: 1.125rem;
      font-weight: 600;
      color: white;
      margin: 0 0 0.5rem;
    }

    .price {
      font-size: 2rem;
      font-weight: 700;
      color: #8c5dfc;
      margin: 0;
    }

    .price-desc {
      font-size: 0.875rem;
      color: #9ca3af;
      margin: 0.5rem 0 1rem;
    }

    .portfolio-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
    }

    .portfolio-item img {
      width: 100%;
      aspect-ratio: 1;
      object-fit: cover;
      border-radius: 0.5rem;
      transition: transform 0.3s ease;
    }

    .portfolio-item img:hover {
      transform: scale(1.05);
    }

    .not-found {
      padding: 3rem;
      text-align: center;
    }

    .not-found h2 {
      color: white;
      margin: 0 0 0.5rem;
    }

    .not-found p {
      color: #9ca3af;
      margin: 0 0 1.5rem;
    }

    @media (max-width: 1024px) {
      .stats-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    @media (max-width: 768px) {
      .profile-header {
        flex-direction: column;
        gap: 1.5rem;
      }

      .profile-info {
        flex-direction: column;
        align-items: center;
        text-align: center;
      }

      .name-row {
        justify-content: center;
      }

      .tags-row {
        justify-content: center;
      }

      .location {
        justify-content: center;
      }

      .action-buttons {
        width: 100%;
      }

      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .pricing-options {
        grid-template-columns: 1fr;
      }

      .portfolio-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  `]
})
export class InfluencerProfileComponent implements OnInit {
  @Input() id!: string;

  private router = inject(Router);
  private favouritesService = inject(FavouritesService);

  influencer: Influencer | undefined;

  ngOnInit(): void {
    this.influencer = MOCK_INFLUENCERS.find(inf => inf.id === this.id);
  }

  get isFavourite(): boolean {
    return this.influencer ? this.favouritesService.isFavourite(this.influencer.id) : false;
  }

  toggleFavourite(): void {
    if (this.influencer) {
      this.favouritesService.toggleFavourite(this.influencer.id);
    }
  }

  formatNumber(num: number): string {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  }

  navigateToDiscover(): void {
    this.router.navigate(['/discover']);
  }
}
