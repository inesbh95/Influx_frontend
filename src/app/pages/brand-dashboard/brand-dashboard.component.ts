import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { MOCK_CAMPAIGNS, MOCK_INFLUENCERS } from '@core/data/mock-data';
import { NavbarComponent, FooterComponent } from '@app/layout';
import { ButtonComponent, CardComponent, BadgeComponent } from '@shared/components';

@Component({
  selector: 'app-brand-dashboard',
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

      <main class="main-content">
        <div class="page-header">
          <div>
            <h1>Brand Dashboard</h1>
            <p>Manage your campaigns and collaborations</p>
          </div>
          <app-button (onClick)="navigateTo('/discover')">
            Find Creators
          </app-button>
        </div>

        <!-- Stats Cards -->
        <div class="stats-grid">
          <app-card>
            <div class="stat-card">
              <span class="stat-value">{{ campaigns.length }}</span>
              <span class="stat-label">Active Campaigns</span>
            </div>
          </app-card>
          <app-card>
            <div class="stat-card">
              <span class="stat-value">{{ getTotalSpent() | currency }}</span>
              <span class="stat-label">Total Spent</span>
            </div>
          </app-card>
          <app-card>
            <div class="stat-card">
              <span class="stat-value">{{ getAvgEngagement() }}%</span>
              <span class="stat-label">Avg. Engagement</span>
            </div>
          </app-card>
          <app-card>
            <div class="stat-card">
              <span class="stat-value">4.2x</span>
              <span class="stat-label">Avg. ROI</span>
            </div>
          </app-card>
        </div>

        <!-- Active Campaigns -->
        <section class="section">
          <h2>Active Campaigns</h2>
          <div class="campaigns-list">
            @for (campaign of campaigns; track campaign.id) {
              <app-card [hoverable]="true">
                <div class="campaign-card" (click)="navigateTo('/campaign/' + campaign.id)">
                  <div class="campaign-info">
                    <h3>{{ campaign.name }}</h3>
                    <p class="campaign-creator">with {{ campaign.influencerName }}</p>
                    <div class="campaign-meta">
                      <app-badge [variant]="getStatusVariant(campaign.status)">
                        {{ campaign.status }}
                      </app-badge>
                      <span class="deadline">Due: {{ campaign.deadline }}</span>
                    </div>
                  </div>
                  <div class="campaign-payment">
                    <span class="payment-amount">{{ campaign.payment | currency }}</span>
                  </div>
                </div>
              </app-card>
            }
          </div>
        </section>

        <!-- Recent Collaborations -->
        <section class="section">
          <h2>Recent Creators</h2>
          <div class="creators-grid">
            @for (creator of recentCreators; track creator.id) {
              <app-card [hoverable]="true">
                <div class="creator-card" (click)="navigateTo('/influencer/' + creator.id)">
                  <img [src]="creator.photo" [alt]="creator.name" class="creator-image" />
                  <h3>{{ creator.name }}</h3>
                  <app-badge variant="secondary">{{ creator.niche }}</app-badge>
                  <p class="creator-stats">{{ formatNumber(creator.followers) }} followers</p>
                </div>
              </app-card>
            }
          </div>
        </section>
      </main>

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

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }

    .page-header h1 {
      font-size: 2rem;
      font-weight: 700;
      color: white;
      margin: 0 0 0.25rem;
    }

    .page-header p {
      color: #9ca3af;
      margin: 0;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .stat-card {
      padding: 1.5rem;
      text-align: center;
    }

    .stat-value {
      display: block;
      font-size: 2rem;
      font-weight: 700;
      color: white;
    }

    .stat-label {
      display: block;
      font-size: 0.875rem;
      color: #9ca3af;
      margin-top: 0.25rem;
    }

    .section {
      margin-bottom: 2rem;
    }

    .section h2 {
      font-size: 1.25rem;
      font-weight: 600;
      color: white;
      margin: 0 0 1rem;
    }

    .campaigns-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .campaign-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem;
      cursor: pointer;
    }

    .campaign-info h3 {
      font-size: 1.125rem;
      font-weight: 600;
      color: white;
      margin: 0 0 0.25rem;
    }

    .campaign-creator {
      color: #9ca3af;
      font-size: 0.875rem;
      margin: 0 0 0.75rem;
    }

    .campaign-meta {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .deadline {
      color: #9ca3af;
      font-size: 0.75rem;
    }

    .payment-amount {
      font-size: 1.5rem;
      font-weight: 700;
      color: #22c55e;
    }

    .creators-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }

    .creator-card {
      padding: 1.5rem;
      text-align: center;
      cursor: pointer;
    }

    .creator-image {
      width: 4rem;
      height: 4rem;
      border-radius: 50%;
      object-fit: cover;
      margin-bottom: 0.75rem;
    }

    .creator-card h3 {
      font-size: 1rem;
      font-weight: 600;
      color: white;
      margin: 0 0 0.5rem;
    }

    .creator-stats {
      color: #9ca3af;
      font-size: 0.75rem;
      margin: 0.5rem 0 0;
    }

    @media (max-width: 1024px) {
      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .creators-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .page-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
      }

      .stats-grid {
        grid-template-columns: 1fr;
      }

      .creators-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class BrandDashboardComponent {
  private router = inject(Router);

  campaigns = MOCK_CAMPAIGNS;
  recentCreators = MOCK_INFLUENCERS.slice(0, 4);

  getTotalSpent(): number {
    return this.campaigns.reduce((sum, c) => sum + c.payment, 0);
  }

  getAvgEngagement(): number {
    const avg = this.recentCreators.reduce((sum, c) => sum + c.engagement, 0) / this.recentCreators.length;
    return Math.round(avg * 10) / 10;
  }

  getStatusVariant(status: string): 'default' | 'secondary' | 'destructive' {
    switch (status) {
      case 'completed':
        return 'default';
      case 'in-progress':
        return 'secondary';
      default:
        return 'destructive';
    }
  }

  formatNumber(num: number): string {
    return num >= 1000 ? `${(num / 1000).toFixed(1)}K` : num.toString();
  }

  navigateTo(path: string): void {
    this.router.navigate([path]);
  }
}
