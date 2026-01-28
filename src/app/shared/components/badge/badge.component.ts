import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type BadgeVariant = 'default' | 'secondary' | 'outline' | 'destructive';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span [class]="badgeClasses" [ngStyle]="customStyles">
      <ng-content></ng-content>
    </span>
  `,
  styles: [`
    span {
      display: inline-flex;
      align-items: center;
      border-radius: 9999px;
      padding: 0.125rem 0.625rem;
      font-size: 0.75rem;
      font-weight: 600;
      line-height: 1;
      transition: colors 0.2s ease;
    }

    .badge-default {
      background: linear-gradient(to right, #8c5dfc, #a449ff);
      color: white;
      border: transparent;
    }

    .badge-secondary {
      background: rgba(140, 93, 252, 0.2);
      color: white;
    }

    .badge-outline {
      background: transparent;
      border: 1px solid currentColor;
    }

    .badge-destructive {
      background: #ef4444;
      color: white;
    }

    /* Tier colors */
    .tier-nano {
      background: rgba(59, 130, 246, 0.1);
      color: #3b82f6;
      border: 1px solid rgba(59, 130, 246, 0.2);
    }

    .tier-micro {
      background: rgba(168, 85, 247, 0.1);
      color: #a855f7;
      border: 1px solid rgba(168, 85, 247, 0.2);
    }

    .tier-mid-tier {
      background: rgba(245, 158, 11, 0.1);
      color: #f59e0b;
      border: 1px solid rgba(245, 158, 11, 0.2);
    }

    .tier-macro {
      background: rgba(34, 197, 94, 0.1);
      color: #22c55e;
      border: 1px solid rgba(34, 197, 94, 0.2);
    }

    .tier-celebrity {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
      border: 1px solid rgba(239, 68, 68, 0.2);
    }
  `]
})
export class BadgeComponent {
  @Input() variant: BadgeVariant = 'default';
  @Input() tier?: string;
  @Input() customStyles: Record<string, string> = {};

  get badgeClasses(): string {
    if (this.tier) {
      return `tier-${this.tier}`;
    }
    return `badge-${this.variant}`;
  }
}
