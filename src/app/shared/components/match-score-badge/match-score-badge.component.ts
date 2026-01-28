import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatchScoreService } from '@core/services';
import { MatchScoreBreakdown } from '@core/models';

@Component({
  selector: 'app-match-score-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="match-badge"
      [class.match-badge-sm]="size === 'sm'"
      [class.match-badge-lg]="size === 'lg'"
      [ngStyle]="{ 'background-color': getBackgroundColor() }"
      (mouseenter)="showTooltip = true"
      (mouseleave)="showTooltip = false"
    >
      <span class="match-score">{{ score }}%</span>
      @if (size !== 'sm') {
        <span class="match-label">Match</span>
      }

      @if (showTooltip && breakdown) {
        <div class="tooltip">
          <div class="tooltip-title">Match Breakdown</div>
          <div class="tooltip-row">
            <span>Niche</span>
            <span>{{ breakdown.niche }}%</span>
          </div>
          <div class="tooltip-row">
            <span>Location</span>
            <span>{{ breakdown.location }}%</span>
          </div>
          <div class="tooltip-row">
            <span>Rating</span>
            <span>{{ breakdown.rating }}%</span>
          </div>
          <div class="tooltip-row">
            <span>Budget</span>
            <span>{{ breakdown.budget }}%</span>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .match-badge {
      position: relative;
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      padding: 0.25rem 0.5rem;
      border-radius: 0.5rem;
      color: white;
      font-weight: 600;
      cursor: help;
    }

    .match-badge-sm {
      padding: 0.125rem 0.375rem;
      font-size: 0.75rem;
    }

    .match-badge-lg {
      padding: 0.5rem 0.75rem;
      font-size: 1rem;
    }

    .match-score {
      font-size: inherit;
    }

    .match-label {
      font-size: 0.625rem;
      opacity: 0.9;
    }

    .tooltip {
      position: absolute;
      top: 100%;
      left: 50%;
      transform: translateX(-50%);
      margin-top: 0.5rem;
      background: #1a0e37;
      border: 1px solid rgba(140, 93, 252, 0.3);
      border-radius: 0.5rem;
      padding: 0.75rem;
      min-width: 150px;
      z-index: 10;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }

    .tooltip-title {
      font-size: 0.75rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
      padding-bottom: 0.5rem;
      border-bottom: 1px solid rgba(140, 93, 252, 0.2);
    }

    .tooltip-row {
      display: flex;
      justify-content: space-between;
      font-size: 0.7rem;
      padding: 0.25rem 0;
    }

    .tooltip-row span:first-child {
      color: #9ca3af;
    }
  `]
})
export class MatchScoreBadgeComponent {
  @Input() score = 0;
  @Input() breakdown?: MatchScoreBreakdown;
  @Input() size: 'sm' | 'default' | 'lg' = 'default';

  private matchScoreService = inject(MatchScoreService);

  showTooltip = false;

  getBackgroundColor(): string {
    return this.matchScoreService.getMatchColor(this.score);
  }
}
