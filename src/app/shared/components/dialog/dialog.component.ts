import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (open) {
      <div class="dialog-overlay" (click)="onOverlayClick($event)">
        <div class="dialog-content" (click)="$event.stopPropagation()">
          <ng-content></ng-content>
        </div>
      </div>
    }
  `,
  styles: [`
    .dialog-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 50;
      animation: fadeIn 0.2s ease;
    }

    .dialog-content {
      background: #2a1a4a;
      border: 1px solid rgba(140, 93, 252, 0.3);
      border-radius: 0.75rem;
      max-width: 32rem;
      width: 90%;
      max-height: 85vh;
      overflow-y: auto;
      animation: slideIn 0.2s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: scale(0.95) translateY(-10px);
      }
      to {
        opacity: 1;
        transform: scale(1) translateY(0);
      }
    }
  `]
})
export class DialogComponent {
  @Input() open = false;
  @Output() openChange = new EventEmitter<boolean>();

  onOverlayClick(event: Event): void {
    event.stopPropagation();
    this.close();
  }

  close(): void {
    this.open = false;
    this.openChange.emit(false);
  }
}

@Component({
  selector: 'app-dialog-header',
  standalone: true,
  template: `
    <div class="dialog-header">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    .dialog-header {
      padding: 1.5rem;
      padding-bottom: 0;
    }

    :host ::ng-deep h2 {
      margin: 0;
      font-size: 1.125rem;
      font-weight: 600;
      color: white;
    }

    :host ::ng-deep p {
      margin: 0.5rem 0 0;
      font-size: 0.875rem;
      color: #9ca3af;
    }
  `]
})
export class DialogHeaderComponent {}

@Component({
  selector: 'app-dialog-content',
  standalone: true,
  template: `
    <div class="dialog-body">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    .dialog-body {
      padding: 1.5rem;
    }
  `]
})
export class DialogContentComponent {}

@Component({
  selector: 'app-dialog-footer',
  standalone: true,
  template: `
    <div class="dialog-footer">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    .dialog-footer {
      padding: 1.5rem;
      padding-top: 0;
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
    }
  `]
})
export class DialogFooterComponent {}
