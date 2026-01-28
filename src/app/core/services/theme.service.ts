import { Injectable, signal, computed, effect } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly STORAGE_KEY = 'influx_theme';

  private readonly _theme = signal<Theme>(this.getInitialTheme());
  private readonly _switchable = signal<boolean>(false);

  readonly theme = this._theme.asReadonly();
  readonly switchable = this._switchable.asReadonly();
  readonly isDark = computed(() => this._theme() === 'dark');

  constructor() {
    effect(() => {
      this.applyTheme(this._theme());
    });
  }

  private getInitialTheme(): Theme {
    if (typeof window === 'undefined') {
      return 'light';
    }
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }
    return 'light';
  }

  private applyTheme(theme: Theme): void {
    if (typeof document === 'undefined') return;

    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    if (this._switchable()) {
      localStorage.setItem(this.STORAGE_KEY, theme);
    }
  }

  setTheme(theme: Theme): void {
    this._theme.set(theme);
  }

  toggleTheme(): void {
    if (!this._switchable()) return;
    this._theme.update(current => current === 'light' ? 'dark' : 'light');
  }

  setSwitchable(switchable: boolean): void {
    this._switchable.set(switchable);
  }

  initialize(defaultTheme: Theme = 'light', switchable: boolean = false): void {
    this._switchable.set(switchable);
    if (!switchable) {
      this._theme.set(defaultTheme);
    }
  }
}
