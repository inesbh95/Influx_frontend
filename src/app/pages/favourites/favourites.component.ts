import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { MOCK_INFLUENCERS } from '@core/data/mock-data';
import { Influencer } from '@core/models';
import { FavouritesService } from '@core/services';

import { NavbarComponent, FooterComponent } from '@app/layout';
import {
  ButtonComponent,
  CardComponent,
  BadgeComponent,
  CheckboxComponent,
  DialogComponent,
  DialogHeaderComponent,
  DialogContentComponent,
  DialogFooterComponent,
  TextareaComponent
} from '@shared/components';
import { ComparisonDialogComponent } from '@app/features/comparison-dialog/comparison-dialog.component';

@Component({
  selector: 'app-favourites',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NavbarComponent,
    FooterComponent,
    ButtonComponent,
    CardComponent,
    BadgeComponent,
    CheckboxComponent,
    DialogComponent,
    DialogHeaderComponent,
    DialogContentComponent,
    DialogFooterComponent,
    TextareaComponent,
    ComparisonDialogComponent
  ],
  template: `
    <div class="page-container">
      <app-navbar [isLoggedIn]="true" userName="FitZone Athletics" />

      <main class="main-content">
        <div class="page-header">
          <div class="header-left">
            <h1>Your Favourites</h1>
            <p>{{ favouriteInfluencers.length }} creator{{ favouriteInfluencers.length !== 1 ? 's' : '' }} shortlisted</p>
          </div>

          <div class="header-actions">
            @if (!compareMode() && favouriteInfluencers.length >= 2) {
              <app-button (onClick)="compareMode.set(true)">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="btn-icon">
                  <path d="M8 3 4 7l4 4"/>
                  <path d="M4 7h16"/>
                  <path d="m16 21 4-4-4-4"/>
                  <path d="M20 17H4"/>
                </svg>
                Compare Creators
              </app-button>
            }

            @if (compareMode()) {
              <app-button
                [disabled]="selectedForCompare().length < 2"
                (onClick)="showComparison.set(true)"
              >
                Compare ({{ selectedForCompare().length }}/3)
              </app-button>
              <app-button variant="outline" (onClick)="clearComparison()">
                Cancel
              </app-button>
            }
          </div>
        </div>

        @if (favouriteInfluencers.length === 0) {
          <app-card>
            <div class="empty-state">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="empty-icon">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
              </svg>
              <h2>No favourites yet</h2>
              <p>Start exploring creators and add them to your favourites by clicking the heart icon</p>
              <app-button (onClick)="navigateToDiscover()">
                Discover Creators
              </app-button>
            </div>
          </app-card>
        } @else {
          <div class="creators-grid">
            @for (influencer of favouriteInfluencers; track influencer.id) {
              <app-card
                [hoverable]="true"
                [selected]="selectedForCompare().includes(influencer.id)"
                (click)="onCardClick(influencer)"
              >
                <div class="card-inner">
                  <!-- Compare Checkbox -->
                  @if (compareMode()) {
                    <div class="compare-checkbox">
                      <app-checkbox
                        [ngModel]="selectedForCompare().includes(influencer.id)"
                        (click)="$event.stopPropagation()"
                        (ngModelChange)="toggleCompareSelection(influencer.id)"
                      />
                    </div>
                  }

                  <!-- Favourite Button -->
                  <button
                    class="favourite-btn is-favourite"
                    (click)="onFavouriteClick($event, influencer.id)"
                    title="Remove from favourites"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="heart-icon">
                      <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z"/>
                    </svg>
                  </button>

                  <!-- Profile -->
                  <div class="profile-section">
                    <img [src]="influencer.photo" [alt]="influencer.name" class="profile-image" />
                  </div>

                  <div class="info-section">
                    <h3 class="influencer-name">{{ influencer.name }}</h3>
                    <app-badge variant="secondary">{{ influencer.niche }}</app-badge>
                  </div>

                  <!-- Rating -->
                  <div class="rating-section">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="star-icon star-filled">
                      <path d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"/>
                    </svg>
                    <span class="rating-value">{{ influencer.stats.successRate }}%</span>
                  </div>

                  <!-- Stats -->
                  <div class="stats-section">
                    <div class="stat-row">
                      <span class="stat-label">Followers:</span>
                      <span class="stat-value">{{ influencer.followers | number }}</span>
                    </div>
                    <div class="stat-row">
                      <span class="stat-label">Engagement:</span>
                      <span class="stat-value">{{ influencer.engagement }}%</span>
                    </div>
                    <div class="stat-row">
                      <span class="stat-label">Starting at:</span>
                      <span class="stat-value">€{{ influencer.pricing.basic }}</span>
                    </div>
                  </div>

                  <!-- Note -->
                  @if (getNote(influencer.id)) {
                    <div class="note-preview">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="note-icon">
                        <path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/>
                        <path d="M15 3v4a2 2 0 0 0 2 2h4"/>
                      </svg>
                      <p class="note-text">{{ getNote(influencer.id) }}</p>
                    </div>
                  }

                  <!-- Actions -->
                  <div class="card-actions">
                    <app-button variant="outline" (onClick)="openNoteDialog($event, influencer)">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="btn-icon">
                        <path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/>
                        <path d="M15 3v4a2 2 0 0 0 2 2h4"/>
                      </svg>
                      {{ getNote(influencer.id) ? 'Edit Note' : 'Add Note' }}
                    </app-button>
                    <app-button (onClick)="onViewProfile($event, influencer)">
                      View Profile
                    </app-button>
                  </div>
                </div>
              </app-card>
            }
          </div>
        }
      </main>

      <app-footer />

      <!-- Comparison Dialog -->
      <app-comparison-dialog
        [open]="showComparison()"
        [influencers]="selectedInfluencers"
        (onClose)="clearComparison()"
      />

      <!-- Notes Dialog -->
      <app-dialog [open]="noteDialogOpen()" (openChange)="noteDialogOpen.set($event)">
        <app-dialog-header>
          <h2>Private Note</h2>
          <p>Add a private note for this creator. Only you can see this.</p>
        </app-dialog-header>

        <app-dialog-content>
          <app-textarea
            label="Note"
            placeholder="Add your thoughts, reminders, or collaboration ideas..."
            [rows]="5"
            [(ngModel)]="currentNote"
          />
        </app-dialog-content>

        <app-dialog-footer>
          <app-button variant="outline" (onClick)="noteDialogOpen.set(false)">
            Cancel
          </app-button>
          <app-button (onClick)="saveNote()">
            Save Note
          </app-button>
        </app-dialog-footer>
      </app-dialog>
    </div>
  `,
  styles: [`
    .page-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      background: #1a0e37;
    }

    .main-content {
      flex: 1;
      max-width: 1280px;
      margin: 0 auto;
      padding: 2rem;
      width: 100%;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }

    .header-left h1 {
      font-size: 2.25rem;
      font-weight: 700;
      color: white;
      margin: 0 0 0.5rem;
    }

    .header-left p {
      color: #9ca3af;
      margin: 0;
    }

    .header-actions {
      display: flex;
      gap: 0.5rem;
    }

    .btn-icon {
      width: 1rem;
      height: 1rem;
      margin-right: 0.5rem;
      stroke-width: 2;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 3rem;
      text-align: center;
    }

    .empty-icon {
      width: 4rem;
      height: 4rem;
      color: rgba(255, 255, 255, 0.4);
      margin-bottom: 1rem;
      stroke-width: 1.5;
    }

    .empty-state h2 {
      color: white;
      font-size: 1.5rem;
      margin: 0 0 0.5rem;
    }

    .empty-state p {
      color: #9ca3af;
      margin: 0 0 1.5rem;
    }

    .creators-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }

    .card-inner {
      padding: 1.5rem;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 1rem;
    }

    .compare-checkbox {
      position: absolute;
      top: 1rem;
      left: 1rem;
      z-index: 10;
    }

    .favourite-btn {
      position: absolute;
      top: 1rem;
      right: 1rem;
      z-index: 10;
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
      border-radius: 50%;
      transition: background 0.2s ease;
    }

    .favourite-btn:hover {
      background: rgba(140, 93, 252, 0.2);
    }

    .heart-icon {
      width: 1.25rem;
      height: 1.25rem;
      color: #ef4444;
    }

    .profile-section {
      margin-top: 1rem;
    }

    .profile-image {
      width: 6rem;
      height: 6rem;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid rgba(140, 93, 252, 0.3);
    }

    .info-section {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
    }

    .influencer-name {
      margin: 0;
      font-size: 1.125rem;
      font-weight: 600;
      color: white;
    }

    .rating-section {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    .star-icon {
      width: 1rem;
      height: 1rem;
    }

    .star-filled {
      fill: #facc15;
      color: #facc15;
    }

    .rating-value {
      font-size: 0.875rem;
      font-weight: 500;
      color: white;
    }

    .stats-section {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      font-size: 0.875rem;
    }

    .stat-row {
      display: flex;
      justify-content: space-between;
    }

    .stat-label {
      color: #9ca3af;
    }

    .stat-value {
      color: white;
      font-weight: 500;
    }

    .note-preview {
      width: 100%;
      padding: 0.75rem;
      background: rgba(26, 14, 55, 0.5);
      border-radius: 0.5rem;
      border: 1px solid rgba(140, 93, 252, 0.2);
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
    }

    .note-icon {
      width: 1rem;
      height: 1rem;
      color: #8c5dfc;
      flex-shrink: 0;
      stroke-width: 2;
    }

    .note-text {
      margin: 0;
      font-size: 0.875rem;
      color: #9ca3af;
      text-align: left;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }

    .card-actions {
      width: 100%;
      display: flex;
      gap: 0.5rem;
    }

    .card-actions app-button {
      flex: 1;
    }

    @media (max-width: 1024px) {
      .creators-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    @media (max-width: 768px) {
      .page-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
      }

      .creators-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 480px) {
      .creators-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class FavouritesComponent {
  private router = inject(Router);
  private favouritesService = inject(FavouritesService);

  compareMode = signal(false);
  selectedForCompare = signal<string[]>([]);
  showComparison = signal(false);
  noteDialogOpen = signal(false);
  selectedInfluencerId = signal<string | null>(null);
  currentNote = '';

  get favouriteInfluencers(): Influencer[] {
    return this.favouritesService.getFavouriteInfluencers(MOCK_INFLUENCERS);
  }

  get selectedInfluencers(): Influencer[] {
    return MOCK_INFLUENCERS.filter(inf => this.selectedForCompare().includes(inf.id));
  }

  getNote(influencerId: string): string {
    return this.favouritesService.getNote(influencerId);
  }

  toggleCompareSelection(influencerId: string): void {
    this.selectedForCompare.update(current => {
      if (current.includes(influencerId)) {
        return current.filter(id => id !== influencerId);
      }
      if (current.length < 3) {
        return [...current, influencerId];
      }
      return current;
    });
  }

  clearComparison(): void {
    this.selectedForCompare.set([]);
    this.compareMode.set(false);
    this.showComparison.set(false);
  }

  onFavouriteClick(event: Event, influencerId: string): void {
    event.stopPropagation();
    this.favouritesService.toggleFavourite(influencerId);
  }

  onCardClick(influencer: Influencer): void {
    if (this.compareMode()) {
      this.toggleCompareSelection(influencer.id);
    } else {
      this.router.navigate(['/influencer', influencer.id]);
    }
  }

  onViewProfile(event: Event, influencer: Influencer): void {
    event.stopPropagation();
    this.router.navigate(['/influencer', influencer.id]);
  }

  openNoteDialog(event: Event, influencer: Influencer): void {
    event.stopPropagation();
    this.selectedInfluencerId.set(influencer.id);
    this.currentNote = this.getNote(influencer.id);
    this.noteDialogOpen.set(true);
  }

  saveNote(): void {
    const id = this.selectedInfluencerId();
    if (id) {
      this.favouritesService.setNote(id, this.currentNote);
      this.noteDialogOpen.set(false);
    }
  }

  navigateToDiscover(): void {
    this.router.navigate(['/discover']);
  }
}
