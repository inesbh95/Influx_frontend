import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ButtonVariant = 'default' | 'outline' | 'ghost' | 'destructive' | 'secondary';
export type ButtonSize = 'default' | 'sm' | 'lg' | 'icon';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [type]="type"
      [disabled]="disabled"
      [class]="buttonClasses"
      (click)="onClick.emit($event)"
    >
      <ng-content></ng-content>
    </button>
  `,
  styles: [`
    :host {
      display: inline-flex;
    }

    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      white-space: nowrap;
      border-radius: 0.5rem;
      font-size: 0.875rem;
      font-weight: 500;
      transition: all 0.2s ease;
      outline: none;
      border: none;
      cursor: pointer;
    }

    button:disabled {
      pointer-events: none;
      opacity: 0.5;
    }

    button:focus-visible {
      outline: 2px solid var(--ring);
      outline-offset: 2px;
    }

    /* Variants */
    .btn-default {
      background: linear-gradient(to right, #8c5dfc, #a449ff);
      color: white;
    }

    .btn-default:hover {
      opacity: 0.9;
    }

    .btn-outline {
      background: transparent;
      border: 1px solid rgba(140, 93, 252, 0.3);
      color: white;
    }

    .btn-outline:hover {
      background: rgba(140, 93, 252, 0.2);
    }

    .btn-ghost {
      background: transparent;
      color: white;
    }

    .btn-ghost:hover {
      background: rgba(140, 93, 252, 0.2);
    }

    .btn-destructive {
      background: #ef4444;
      color: white;
    }

    .btn-destructive:hover {
      background: #dc2626;
    }

    .btn-secondary {
      background: rgba(140, 93, 252, 0.2);
      color: white;
    }

    .btn-secondary:hover {
      background: rgba(140, 93, 252, 0.3);
    }

    /* Sizes */
    .btn-size-default {
      height: 2.5rem;
      padding: 0.5rem 1rem;
    }

    .btn-size-sm {
      height: 2.25rem;
      padding: 0.25rem 0.75rem;
      font-size: 0.8125rem;
    }

    .btn-size-lg {
      height: 2.75rem;
      padding: 0.5rem 2rem;
    }

    .btn-size-icon {
      height: 2.5rem;
      width: 2.5rem;
      padding: 0;
    }

    .w-full {
      width: 100%;
    }
  `]
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'default';
  @Input() size: ButtonSize = 'default';
  @Input() disabled = false;
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() fullWidth = false;

  @Output() onClick = new EventEmitter<Event>();

  get buttonClasses(): string {
    const classes = [
      `btn-${this.variant}`,
      `btn-size-${this.size}`
    ];

    if (this.fullWidth) {
      classes.push('w-full');
    }

    return classes.join(' ');
  }
}
