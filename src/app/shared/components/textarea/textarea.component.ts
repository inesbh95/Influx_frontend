import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-textarea',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TextareaComponent),
      multi: true
    }
  ],
  template: `
    <div class="textarea-wrapper">
      @if (label) {
        <label [for]="id" class="textarea-label">{{ label }}</label>
      }
      <textarea
        [id]="id"
        [placeholder]="placeholder"
        [disabled]="disabled"
        [rows]="rows"
        [(ngModel)]="value"
        (ngModelChange)="onInputChange($event)"
        (blur)="onTouched()"
      ></textarea>
    </div>
  `,
  styles: [`
    .textarea-wrapper {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .textarea-label {
      font-size: 0.875rem;
      font-weight: 500;
      color: white;
    }

    textarea {
      width: 100%;
      padding: 0.75rem;
      background: rgba(26, 14, 55, 0.5);
      border: 1px solid rgba(140, 93, 252, 0.2);
      border-radius: 0.5rem;
      color: white;
      font-size: 0.875rem;
      font-family: inherit;
      resize: vertical;
      outline: none;
      transition: border-color 0.2s ease;
    }

    textarea::placeholder {
      color: #6b7280;
    }

    textarea:focus {
      border-color: #8c5dfc;
      box-shadow: 0 0 0 2px rgba(140, 93, 252, 0.2);
    }

    textarea:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `]
})
export class TextareaComponent implements ControlValueAccessor {
  @Input() id = `textarea-${Math.random().toString(36).substr(2, 9)}`;
  @Input() placeholder = '';
  @Input() label = '';
  @Input() disabled = false;
  @Input() rows = 4;

  value = '';

  private onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  onInputChange(value: string): void {
    this.value = value;
    this.onChange(value);
  }

  writeValue(value: string): void {
    this.value = value || '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}
