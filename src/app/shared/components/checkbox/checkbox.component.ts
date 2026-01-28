import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkbox',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CheckboxComponent),
      multi: true
    }
  ],
  template: `
    <label class="checkbox-wrapper">
      <input
        type="checkbox"
        [id]="id"
        [disabled]="disabled"
        [checked]="checked"
        (change)="onCheckChange($event)"
      />
      <span class="checkbox-custom"></span>
      @if (label) {
        <span class="checkbox-label">{{ label }}</span>
      }
      <ng-content></ng-content>
    </label>
  `,
  styles: [`
    .checkbox-wrapper {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
      user-select: none;
    }

    input[type="checkbox"] {
      position: absolute;
      opacity: 0;
      width: 0;
      height: 0;
    }

    .checkbox-custom {
      width: 1rem;
      height: 1rem;
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 0.25rem;
      background: transparent;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    }

    input[type="checkbox"]:checked + .checkbox-custom {
      background: #8c5dfc;
      border-color: #8c5dfc;
    }

    input[type="checkbox"]:checked + .checkbox-custom::after {
      content: '';
      width: 0.5rem;
      height: 0.25rem;
      border: 2px solid white;
      border-top: none;
      border-right: none;
      transform: rotate(-45deg);
      margin-bottom: 2px;
    }

    input[type="checkbox"]:focus + .checkbox-custom {
      box-shadow: 0 0 0 2px rgba(140, 93, 252, 0.3);
    }

    input[type="checkbox"]:disabled + .checkbox-custom {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .checkbox-label {
      color: white;
      font-size: 0.875rem;
    }
  `]
})
export class CheckboxComponent implements ControlValueAccessor {
  @Input() id = `checkbox-${Math.random().toString(36).substr(2, 9)}`;
  @Input() label = '';
  @Input() disabled = false;

  checked = false;

  private onChange: (value: boolean) => void = () => {};
  private onTouched: () => void = () => {};

  onCheckChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.checked = target.checked;
    this.onChange(this.checked);
    this.onTouched();
  }

  writeValue(value: boolean): void {
    this.checked = value || false;
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}
