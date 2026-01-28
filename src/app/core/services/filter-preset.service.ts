import { Injectable, signal } from '@angular/core';
import { FilterPreset, FilterPresetFilters } from '../models';

@Injectable({
  providedIn: 'root'
})
export class FilterPresetService {
  private readonly STORAGE_KEY = 'brandDiscoverPresets';

  private readonly _presets = signal<FilterPreset[]>(this.loadPresets());

  readonly presets = this._presets.asReadonly();

  private loadPresets(): FilterPreset[] {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(this.STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  private savePresets(): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this._presets()));
  }

  savePreset(name: string, filters: FilterPresetFilters): FilterPreset {
    const preset: FilterPreset = {
      id: Date.now().toString(),
      name,
      filters
    };

    this._presets.update(current => [...current, preset]);
    this.savePresets();
    return preset;
  }

  deletePreset(presetId: string): void {
    this._presets.update(current => current.filter(p => p.id !== presetId));
    this.savePresets();
  }

  getPreset(presetId: string): FilterPreset | undefined {
    return this._presets().find(p => p.id === presetId);
  }

  updatePreset(presetId: string, filters: FilterPresetFilters): void {
    this._presets.update(current =>
      current.map(p =>
        p.id === presetId ? { ...p, filters } : p
      )
    );
    this.savePresets();
  }
}
