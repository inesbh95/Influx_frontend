import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { MOCK_CAMPAIGNS } from '@core/data/mock-data';
import { Campaign } from '@core/models';
import { NavbarComponent, FooterComponent } from '@app/layout';
import { CardComponent, ButtonComponent, BadgeComponent } from '@shared/components';

@Component({
  selector: 'app-campaign-overview',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent, CardComponent, ButtonComponent, BadgeComponent],
  template: `
    <div class="page-container">
      <app-navbar [isLoggedIn]="true" userName="FitZone Athletics" />

      @if (campaign) {
        <main class="main-content">
          <div class="page-header">
            <div>
              <h1>{{ campaign.name }}</h1>
              <p>Campaign with {{ campaign.influencerName }}</p>
            </div>
            <app-badge [variant]="getStatusVariant(campaign.status)">{{ campaign.status }}</app-badge>
          </div>

          <div class="content-grid">
            <app-card>
              <div class="card-inner">
                <h2>Campaign Details</h2>
                <div class="detail-row"><span class="label">Brand:</span><span class="value">{{ campaign.brandName }}</span></div>
                <div class="detail-row"><span class="label">Creator:</span><span class="value">{{ campaign.influencerName }}</span></div>
                <div class="detail-row"><span class="label">Deadline:</span><span class="value">{{ campaign.deadline }}</span></div>
                <div class="detail-row"><span class="label">Payment:</span><span class="value payment">{{ campaign.payment | currency }}</span></div>
              </div>
            </app-card>

            <app-card>
              <div class="card-inner">
                <h2>Deliverables</h2>
                <ul class="deliverables-list">
                  @for (item of campaign.deliverables; track $index) {
                    <li>{{ item }}</li>
                  }
                </ul>
              </div>
            </app-card>

            <app-card>
              <div class="card-inner">
                <h2>Messages</h2>
                <div class="messages-list">
                  @for (message of campaign.messages; track message.id) {
                    <div class="message" [class.brand]="message.sender === 'brand'">
                      <span class="sender">{{ message.sender === 'brand' ? campaign.brandName : campaign.influencerName }}</span>
                      <p>{{ message.text }}</p>
                      <span class="timestamp">{{ message.timestamp | date:'short' }}</span>
                    </div>
                  }
                </div>
              </div>
            </app-card>
          </div>
        </main>
      } @else {
        <main class="main-content">
          <app-card><div class="not-found"><h2>Campaign not found</h2><app-button (onClick)="navigateBack()">Go Back</app-button></div></app-card>
        </main>
      }

      <app-footer />
    </div>
  `,
  styles: [`
    .page-container { min-height: 100vh; display: flex; flex-direction: column; background: #1a0e37; }
    .main-content { flex: 1; max-width: 1280px; margin: 0 auto; padding: 2rem; width: 100%; }
    .page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem; }
    .page-header h1 { font-size: 2rem; font-weight: 700; color: white; margin: 0 0 0.25rem; }
    .page-header p { color: #9ca3af; margin: 0; }
    .content-grid { display: flex; flex-direction: column; gap: 1.5rem; }
    .card-inner { padding: 1.5rem; }
    .card-inner h2 { font-size: 1.25rem; font-weight: 600; color: white; margin: 0 0 1rem; }
    .detail-row { display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid rgba(140, 93, 252, 0.1); }
    .label { color: #9ca3af; }
    .value { color: white; font-weight: 500; }
    .value.payment { color: #22c55e; font-size: 1.25rem; }
    .deliverables-list { list-style: none; padding: 0; margin: 0; }
    .deliverables-list li { position: relative; padding: 0.5rem 0 0.5rem 1.5rem; color: #9ca3af; }
    .deliverables-list li::before { content: ''; position: absolute; left: 0; top: 1rem; width: 0.5rem; height: 0.5rem; background: #8c5dfc; border-radius: 50%; }
    .messages-list { display: flex; flex-direction: column; gap: 1rem; }
    .message { padding: 1rem; background: rgba(26, 14, 55, 0.5); border-radius: 0.5rem; }
    .message.brand { border-left: 3px solid #8c5dfc; }
    .sender { font-size: 0.75rem; font-weight: 600; color: #8c5dfc; }
    .message p { color: white; margin: 0.5rem 0; }
    .timestamp { font-size: 0.75rem; color: #6b7280; }
    .not-found { padding: 3rem; text-align: center; }
    .not-found h2 { color: white; margin: 0 0 1rem; }
  `]
})
export class CampaignOverviewComponent implements OnInit {
  @Input() id!: string;
  private router = inject(Router);
  campaign: Campaign | undefined;

  ngOnInit(): void {
    this.campaign = MOCK_CAMPAIGNS.find(c => c.id === this.id);
  }

  getStatusVariant(status: string): 'default' | 'secondary' | 'destructive' {
    switch (status) {
      case 'completed': return 'default';
      case 'in-progress': return 'secondary';
      default: return 'destructive';
    }
  }

  navigateBack(): void {
    this.router.navigate(['/brand/dashboard']);
  }
}
