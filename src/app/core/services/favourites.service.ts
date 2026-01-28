import { Injectable, signal, computed } from '@angular/core';
import { Influencer } from '../models';

@Injectable({
  providedIn: 'root'
})
export class FavouritesService {
  private readonly FAVOURITES_KEY = 'influx_favourites';
  private readonly NOTES_KEY = 'influx_notes';

  private readonly _favourites = signal<string[]>(this.loadFavourites());
  private readonly _notes = signal<Record<string, string>>(this.loadNotes());

  readonly favourites = this._favourites.asReadonly();
  readonly notes = this._notes.asReadonly();
  readonly favouriteCount = computed(() => this._favourites().length);

  private loadFavourites(): string[] {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(this.FAVOURITES_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  private loadNotes(): Record<string, string> {
    if (typeof window === 'undefined') return {};
    const stored = localStorage.getItem(this.NOTES_KEY);
    return stored ? JSON.parse(stored) : {};
  }

  private saveFavourites(): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(this.FAVOURITES_KEY, JSON.stringify(this._favourites()));
  }

  private saveNotes(): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(this.NOTES_KEY, JSON.stringify(this._notes()));
  }

  toggleFavourite(influencerId: string): void {
    this._favourites.update(current => {
      if (current.includes(influencerId)) {
        return current.filter(id => id !== influencerId);
      }
      return [...current, influencerId];
    });
    this.saveFavourites();
  }

  isFavourite(influencerId: string): boolean {
    return this._favourites().includes(influencerId);
  }

  getFavouriteInfluencers(allInfluencers: Influencer[]): Influencer[] {
    const favouriteIds = this._favourites();
    return allInfluencers.filter(inf => favouriteIds.includes(inf.id));
  }

  setNote(influencerId: string, note: string): void {
    this._notes.update(current => ({
      ...current,
      [influencerId]: note
    }));
    this.saveNotes();
  }

  getNote(influencerId: string): string {
    return this._notes()[influencerId] || '';
  }

  removeNote(influencerId: string): void {
    this._notes.update(current => {
      const updated = { ...current };
      delete updated[influencerId];
      return updated;
    });
    this.saveNotes();
  }

  clearAllFavourites(): void {
    this._favourites.set([]);
    this.saveFavourites();
  }
}
