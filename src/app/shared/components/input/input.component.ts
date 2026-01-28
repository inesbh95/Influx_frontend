import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true
    }
  ],
  template: `
    <div class="input-wrapper">
      @if (label) {
        <label [for]="id" class="input-label">{{ label }}</label>
      }
      <div class="input-container" [class.has-icon]="hasIcon">
        @if (hasIcon) {
          <div class="input-icon">
            <ng-content select="[icon]"></ng-content>
          </div>
        }
        <input
          [id]="id"
          [type]="type"
          [placeholder]="placeholder"
          [disabled]="disabled"
          [class.with-icon]="hasIcon"
          [(ngModel)]="value"
          (ngModelChange)="onInputChange($event)"
          (blur)="onTouched()"
          [attr.list]="datalistId"
        />
      </div>
      @if (datalistOptions.length > 0) {
        <datalist [id]="datalistId">
          @for (option of datalistOptions; track option) {
            <option [value]="option"></option>
          }
        </datalist>
      }
    </div>
  `,
  styles: [`
    .input-wrapper {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .input-label {
      font-size: 0.875rem;
      font-weight: 500;
      color: white;
    }

    .input-container {
      position: relative;
      display: flex;
      align-items: center;
    }

    .input-icon {
      position: absolute;
      left: 0.75rem;
      color: #9ca3af;
      pointer-events: none;
      display: flex;
      align-items: center;
    }

    input {
      width: 100%;
      height: 2.5rem;
      padding: 0.5rem 0.75rem;
      background: #2a1a4a;
      border: 1px solid rgba(140, 93, 252, 0.3);
      border-radius: 0.5rem;
      color: white;
      font-size: 0.875rem;
      outline: none;
      transition: border-color 0.2s ease;
    }

    input::placeholder {
      color: #9ca3af;
    }

    input:focus {
      border-color: #8c5dfc;
      box-shadow: 0 0 0 2px rgba(140, 93, 252, 0.2);
    }

    input:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    input.with-icon {
      padding-left: 2.5rem;
    }
  `]
})
export class InputComponent implements ControlValueAccessor {
  @Input() id = `input-${Math.random().toString(36).substr(2, 9)}`;
  @Input() type: 'text' | 'number' | 'email' | 'password' = 'text';
  @Input() placeholder = '';
  @Input() label = '';
  @Input() disabled = false;
  @Input() hasIcon = false;
  @Input() datalistOptions: string[] = [];

  value = '';

  private onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  get datalistId(): string | null {
    return this.datalistOptions.length > 0 ? `${this.id}-datalist` : null;
  }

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
