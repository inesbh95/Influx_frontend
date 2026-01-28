import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="card"
      [class.card-hoverable]="hoverable"
      [class.card-selected]="selected"
      [ngStyle]="customStyles"
    >
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    .card {
      background: linear-gradient(to bottom right, rgba(42, 26, 74, 0.8), rgba(26, 14, 55, 0.8));
      border: 1px solid rgba(140, 93, 252, 0.2);
      border-radius: 0.75rem;
      backdrop-filter: blur(8px);
      transition: all 0.3s ease;
    }

    .card-hoverable {
      cursor: pointer;
    }

    .card-hoverable:hover {
      transform: translateY(-0.5rem);
      box-shadow: 0 25px 50px -12px rgba(140, 93, 252, 0.2);
      background: linear-gradient(to bottom right, rgba(61, 42, 95, 0.9), rgba(42, 21, 80, 0.9));
    }

    .card-selected {
      border-color: #8c5dfc;
      background: linear-gradient(to bottom right, rgba(140, 93, 252, 0.3), rgba(164, 73, 255, 0.2));
    }
  `]
})
export class CardComponent {
  @Input() hoverable = false;
  @Input() selected = false;
  @Input() customStyles: Record<string, string> = {};
}

@Component({
  selector: 'app-card-header',
  standalone: true,
  template: `
    <div class="card-header">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    .card-header {
      padding: 1.5rem;
      padding-bottom: 0;
    }
  `]
})
export class CardHeaderComponent {}

@Component({
  selector: 'app-card-content',
  standalone: true,
  template: `
    <div class="card-content">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    .card-content {
      padding: 1.5rem;
    }
  `]
})
export class CardContentComponent {}

@Component({
  selector: 'app-card-footer',
  standalone: true,
  template: `
    <div class="card-footer">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    .card-footer {
      padding: 1.5rem;
      padding-top: 0;
      display: flex;
      gap: 0.5rem;
    }
  `]
})
export class CardFooterComponent {}
