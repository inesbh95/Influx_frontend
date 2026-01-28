import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

export interface SelectOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true
    }
  ],
  template: `
    <div class="select-wrapper">
      @if (label) {
        <label [for]="id" class="select-label">{{ label }}</label>
      }
      <select
        [id]="id"
        [disabled]="disabled"
        [(ngModel)]="value"
        (ngModelChange)="onSelectChange($event)"
        (blur)="onTouched()"
      >
        @for (option of options; track option.value) {
          <option [value]="option.value">{{ option.label }}</option>
        }
      </select>
    </div>
  `,
  styles: [`
    .select-wrapper {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .select-label {
      font-size: 0.875rem;
      font-weight: 500;
      color: white;
    }

    select {
      width: 100%;
      height: 2.5rem;
      padding: 0.5rem 0.75rem;
      background: #1a0e37;
      border: 1px solid rgba(140, 93, 252, 0.3);
      border-radius: 0.5rem;
      color: white;
      font-size: 0.875rem;
      outline: none;
      cursor: pointer;
      appearance: none;
      background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
      background-position: right 0.5rem center;
      background-repeat: no-repeat;
      background-size: 1.5em 1.5em;
      padding-right: 2.5rem;
    }

    select:focus {
      border-color: #8c5dfc;
      box-shadow: 0 0 0 2px rgba(140, 93, 252, 0.2);
    }

    select:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    select option {
      background: #1a0e37;
      color: white;
    }
  `]
})
export class SelectComponent implements ControlValueAccessor {
  @Input() id = `select-${Math.random().toString(36).substr(2, 9)}`;
  @Input() label = '';
  @Input() options: SelectOption[] = [];
  @Input() disabled = false;

  @Output() valueChange = new EventEmitter<string>();

  value = '';

  private onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  onSelectChange(value: string): void {
    this.value = value;
    this.onChange(value);
    this.valueChange.emit(value);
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
