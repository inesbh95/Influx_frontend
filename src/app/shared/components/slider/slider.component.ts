import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-slider',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SliderComponent),
      multi: true
    }
  ],
  template: `
    <div class="slider-wrapper">
      @if (label) {
        <label class="slider-label">
          {{ label }}: {{ displayValue }}
        </label>
      }
      <input
        type="range"
        [min]="min"
        [max]="max"
        [step]="step"
        [disabled]="disabled"
        [value]="value"
        (input)="onSliderChange($event)"
      />
    </div>
  `,
  styles: [`
    .slider-wrapper {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .slider-label {
      font-size: 0.875rem;
      font-weight: 500;
      color: white;
    }

    input[type="range"] {
      width: 100%;
      height: 0.5rem;
      border-radius: 0.25rem;
      background: rgba(140, 93, 252, 0.2);
      appearance: none;
      cursor: pointer;
    }

    input[type="range"]::-webkit-slider-thumb {
      appearance: none;
      width: 1rem;
      height: 1rem;
      border-radius: 50%;
      background: #8c5dfc;
      cursor: pointer;
      transition: transform 0.2s ease;
    }

    input[type="range"]::-webkit-slider-thumb:hover {
      transform: scale(1.1);
    }

    input[type="range"]::-moz-range-thumb {
      width: 1rem;
      height: 1rem;
      border-radius: 50%;
      background: #8c5dfc;
      cursor: pointer;
      border: none;
    }

    input[type="range"]:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `]
})
export class SliderComponent implements ControlValueAccessor {
  @Input() label = '';
  @Input() min = 0;
  @Input() max = 100;
  @Input() step = 1;
  @Input() disabled = false;
  @Input() suffix = '';
  @Input() formatFn?: (value: number) => string;

  @Output() valueChange = new EventEmitter<number>();

  value = 0;

  private onChange: (value: number) => void = () => {};
  private onTouched: () => void = () => {};

  get displayValue(): string {
    if (this.formatFn) {
      return this.formatFn(this.value);
    }
    return `${this.value}${this.suffix}`;
  }

  onSliderChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value = parseFloat(target.value);
    this.onChange(this.value);
    this.valueChange.emit(this.value);
    this.onTouched();
  }

  writeValue(value: number): void {
    this.value = value ?? this.min;
  }

  registerOnChange(fn: (value: number) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}
