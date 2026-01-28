import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Influencer } from '@core/models';
import { DialogComponent, DialogHeaderComponent, DialogContentComponent, DialogFooterComponent, ButtonComponent, BadgeComponent } from '@shared/components';

@Component({
  selector: 'app-comparison-dialog',
  standalone: true,
  imports: [
    CommonModule,
    DialogComponent,
    DialogHeaderComponent,
    DialogContentComponent,
    DialogFooterComponent,
    ButtonComponent,
    BadgeComponent
  ],
  template: `
    <app-dialog [open]="open" (openChange)="onClose.emit()">
      <app-dialog-header>
        <h2>Compare Creators</h2>
        <p>Side-by-side comparison of selected creators</p>
      </app-dialog-header>

      <app-dialog-content>
        <div class="comparison-grid" [style.gridTemplateColumns]="'repeat(' + influencers.length + ', 1fr)'">
          <!-- Profile Images Row -->
          @for (inf of influencers; track inf.id) {
            <div class="comparison-cell profile-cell">
              <img [src]="inf.photo" [alt]="inf.name" class="comparison-image" />
              <h4 class="comparison-name">{{ inf.name }}</h4>
              <app-badge variant="secondary">{{ inf.niche }}</app-badge>
            </div>
          }

          <!-- Followers Row -->
          <div class="comparison-label">Followers</div>
          @for (inf of influencers; track inf.id; let i = $index) {
            @if (i > 0) {
              <div class="comparison-cell"></div>
            }
          }
          @for (inf of influencers; track inf.id) {
            <div class="comparison-cell">
              <span class="comparison-value">{{ formatNumber(inf.followers) }}</span>
            </div>
          }

          <!-- Engagement Row -->
          <div class="comparison-label">Engagement</div>
          @for (inf of influencers; track inf.id; let i = $index) {
            @if (i > 0) {
              <div class="comparison-cell"></div>
            }
          }
          @for (inf of influencers; track inf.id) {
            <div class="comparison-cell">
              <span class="comparison-value">{{ inf.engagement }}%</span>
            </div>
          }

          <!-- Success Rate Row -->
          <div class="comparison-label">Success Rate</div>
          @for (inf of influencers; track inf.id; let i = $index) {
            @if (i > 0) {
              <div class="comparison-cell"></div>
            }
          }
          @for (inf of influencers; track inf.id) {
            <div class="comparison-cell">
              <span class="comparison-value">{{ inf.stats.successRate }}%</span>
            </div>
          }

          <!-- ROI Row -->
          <div class="comparison-label">ROI</div>
          @for (inf of influencers; track inf.id; let i = $index) {
            @if (i > 0) {
              <div class="comparison-cell"></div>
            }
          }
          @for (inf of influencers; track inf.id) {
            <div class="comparison-cell">
              <span class="comparison-value">{{ inf.stats.roi }}x</span>
            </div>
          }

          <!-- Projects Row -->
          <div class="comparison-label">Total Projects</div>
          @for (inf of influencers; track inf.id; let i = $index) {
            @if (i > 0) {
              <div class="comparison-cell"></div>
            }
          }
          @for (inf of influencers; track inf.id) {
            <div class="comparison-cell">
              <span class="comparison-value">{{ inf.stats.totalCampaigns }}</span>
            </div>
          }

          <!-- Basic Price Row -->
          <div class="comparison-label">Starting Price</div>
          @for (inf of influencers; track inf.id; let i = $index) {
            @if (i > 0) {
              <div class="comparison-cell"></div>
            }
          }
          @for (inf of influencers; track inf.id) {
            <div class="comparison-cell">
              <span class="comparison-value price">\${{ inf.pricing.basic }}</span>
            </div>
          }

          <!-- Location Row -->
          <div class="comparison-label">Location</div>
          @for (inf of influencers; track inf.id; let i = $index) {
            @if (i > 0) {
              <div class="comparison-cell"></div>
            }
          }
          @for (inf of influencers; track inf.id) {
            <div class="comparison-cell">
              <span class="comparison-value location">{{ inf.location }}</span>
            </div>
          }
        </div>
      </app-dialog-content>

      <app-dialog-footer>
        <app-button variant="outline" (onClick)="onClose.emit()">
          Close
        </app-button>
      </app-dialog-footer>
    </app-dialog>
  `,
  styles: [`
    .comparison-grid {
      display: grid;
      gap: 1rem;
    }

    .comparison-cell {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 0.75rem;
      background: rgba(26, 14, 55, 0.5);
      border-radius: 0.5rem;
    }

    .profile-cell {
      padding: 1.5rem;
      gap: 0.75rem;
    }

    .comparison-image {
      width: 5rem;
      height: 5rem;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid rgba(140, 93, 252, 0.3);
    }

    .comparison-name {
      margin: 0;
      font-size: 1rem;
      font-weight: 600;
      color: white;
    }

    .comparison-label {
      grid-column: 1 / -1;
      font-size: 0.75rem;
      font-weight: 500;
      color: #9ca3af;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding-top: 0.75rem;
      border-top: 1px solid rgba(140, 93, 252, 0.1);
      margin-top: 0.5rem;
    }

    .comparison-value {
      font-size: 1rem;
      font-weight: 600;
      color: white;
    }

    .comparison-value.price {
      color: #22c55e;
    }

    .comparison-value.location {
      font-size: 0.875rem;
      font-weight: 400;
      color: #9ca3af;
    }
  `]
})
export class ComparisonDialogComponent {
  @Input() open = false;
  @Input() influencers: Influencer[] = [];
  @Output() onClose = new EventEmitter<void>();

  formatNumber(num: number): string {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  }
}
