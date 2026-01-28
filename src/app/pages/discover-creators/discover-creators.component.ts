import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { MOCK_INFLUENCERS, NICHES, LOCATION_SUGGESTIONS, COLLABORATION_TYPES } from '@core/data/mock-data';
import { Influencer, FilterPresetFilters } from '@core/models';
import { FavouritesService, FilterPresetService, MatchScoreService, ToastService } from '@core/services';

import { NavbarComponent, FooterComponent } from '@app/layout';
import {
  ButtonComponent,
  CardComponent,
  InputComponent,
  SelectComponent,
  SelectOption,
  CheckboxComponent,
  SliderComponent,
  DialogComponent,
  DialogHeaderComponent,
  DialogContentComponent,
  DialogFooterComponent
} from '@shared/components';
import { InfluencerCardComponent } from '@app/features/influencer-card/influencer-card.component';

@Component({
  selector: 'app-discover-creators',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NavbarComponent,
    FooterComponent,
    ButtonComponent,
    CardComponent,
    InputComponent,
    SelectComponent,
    CheckboxComponent,
    SliderComponent,
    DialogComponent,
    DialogHeaderComponent,
    DialogContentComponent,
    DialogFooterComponent,
    InfluencerCardComponent
  ],
  template: `
    <div class="page-container">
      <app-navbar [isLoggedIn]="true" userName="FitZone Athletics" />

      <main class="main-content">
        <div class="page-header">
          <h1>Discover Creators</h1>
          <p>Find the perfect influencer for your campaign</p>
        </div>

        <!-- Search Bar -->
        <div class="search-section">
          <div class="search-input-wrapper">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="search-icon">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.3-4.3"/>
            </svg>
            <input
              type="text"
              class="search-input"
              placeholder="Search by name or niche..."
              [(ngModel)]="searchQuery"
            />
          </div>

          @if (presetService.presets().length > 0) {
            <app-select
              [options]="presetOptions()"
              [(ngModel)]="selectedPreset"
              (valueChange)="loadPreset($event)"
            />
          }

          <app-button variant="outline" (onClick)="showSavePresetDialog.set(true)">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="btn-icon">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
              <polyline points="17 21 17 13 7 13 7 21"/>
              <polyline points="7 3 7 8 15 8"/>
            </svg>
            Save Filters
          </app-button>

          <app-button variant="outline" (onClick)="toggleFilters()">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="btn-icon">
              <line x1="4" x2="4" y1="21" y2="14"/>
              <line x1="4" x2="4" y1="10" y2="3"/>
              <line x1="12" x2="12" y1="21" y2="12"/>
              <line x1="12" x2="12" y1="8" y2="3"/>
              <line x1="20" x2="20" y1="21" y2="16"/>
              <line x1="20" x2="20" y1="12" y2="3"/>
            </svg>
            {{ showFilters() ? 'Hide' : 'Show' }} Filters
          </app-button>
        </div>

        <!-- Filters Section -->
        @if (showFilters()) {
          <app-card>
            <div class="filters-content">
              <div class="filters-grid">
                <app-select
                  label="Type of Content"
                  [options]="contentTypeOptions"
                  [(ngModel)]="contentType"
                />

                <app-input
                  label="Audience Location"
                  placeholder="Type country or continent..."
                  [datalistOptions]="locationSuggestions"
                  [(ngModel)]="audienceLocation"
                />

                <app-select
                  label="Platform"
                  [options]="platformOptions"
                  [(ngModel)]="platform"
                />

                <app-select
                  label="Language"
                  [options]="languageOptions"
                  [(ngModel)]="language"
                />

                <app-slider
                  label="Min Engagement Rate"
                  [min]="1"
                  [max]="10"
                  [step]="0.1"
                  suffix="%"
                  [(ngModel)]="engagementRate"
                />

                <app-select
                  label="Minimum Rating"
                  [options]="ratingOptions"
                  [(ngModel)]="rating"
                />

                <app-slider
                  label="Min Past Projects"
                  [min]="0"
                  [max]="100"
                  [step]="5"
                  [(ngModel)]="minProjects"
                />

                <div class="checkbox-group">
                  <app-checkbox [(ngModel)]="availableOnly" label="Available for new campaigns" />
                </div>

                <div class="checkbox-group">
                  <app-checkbox [(ngModel)]="perfectMatchOnly">
                    <span class="perfect-match-label">Perfect Match 90%+</span>
                  </app-checkbox>
                </div>
              </div>

              <!-- More Filters Toggle -->
              <app-button variant="ghost" [fullWidth]="true" (onClick)="toggleMoreFilters()">
                {{ showMoreFilters() ? 'Hide' : 'Show' }} More Filters
              </app-button>

              @if (showMoreFilters()) {
                <div class="more-filters">
                  <div class="filters-grid">
                    <div class="full-width">
                      <label class="filter-label">
                        Followers: {{ followerMin | number }} - {{ followerMax | number }}
                      </label>
                      <div class="range-inputs">
                        <input type="range" [min]="0" [max]="1000000" [step]="10000" [(ngModel)]="followerMin" />
                        <input type="range" [min]="0" [max]="1000000" [step]="10000" [(ngModel)]="followerMax" />
                      </div>
                    </div>

                    <app-select
                      label="Influencer Tier"
                      [options]="tierOptions"
                      [(ngModel)]="influencerTier"
                    />

                    <div class="checkbox-group">
                      <app-checkbox [(ngModel)]="verifiedOnly" label="Verified creators only" />
                    </div>

                    <app-input
                      label="Min Price ($)"
                      type="number"
                      placeholder="0"
                      [(ngModel)]="priceMin"
                    />

                    <app-input
                      label="Max Price ($)"
                      type="number"
                      placeholder="10000"
                      [(ngModel)]="priceMax"
                    />

                    <div class="full-width">
                      <label class="filter-label">Type of Collaboration</label>
                      <div class="collaboration-types">
                        @for (type of collaborationTypesList; track type) {
                          <app-button
                            [variant]="collaborationTypes.includes(type) ? 'default' : 'outline'"
                            size="sm"
                            (onClick)="toggleCollaborationType(type)"
                          >
                            {{ type }}
                          </app-button>
                        }
                      </div>
                    </div>
                  </div>
                </div>
              }

              <!-- Sorting -->
              <div class="sorting-section">
                <label class="filter-label">Sort By</label>
                <div class="sort-buttons">
                  @for (option of sortOptions; track option.value) {
                    <app-button
                      [variant]="sortBy === option.value ? 'default' : 'outline'"
                      size="sm"
                      (onClick)="sortBy = option.value"
                    >
                      {{ option.label }}
                    </app-button>
                  }
                </div>
              </div>
            </div>
          </app-card>
        }

        <!-- Results Count -->
        <div class="results-count">
          <p>{{ filteredInfluencers().length }} creators found</p>
        </div>

        <!-- Creator Cards Grid -->
        <div class="creators-grid">
          @for (influencer of filteredInfluencers(); track influencer.id) {
            <app-influencer-card
              [influencer]="influencer"
              [showMatchScore]="true"
              [showOnlineStatus]="true"
              [brandFilters]="{
                niche: contentType !== 'all' ? contentType : undefined,
                country: audienceLocation !== 'all' ? audienceLocation : undefined,
                budget: priceMax ? +priceMax : undefined
              }"
              (cardClick)="navigateToProfile($event)"
              (viewProfile)="navigateToProfile($event)"
            />
          } @empty {
            <div class="no-results">
              <p>No creators found matching your filters.</p>
              <app-button variant="outline" (onClick)="clearFilters()">
                Clear All Filters
              </app-button>
            </div>
          }
        </div>
      </main>

      <app-footer />

      <!-- Save Preset Dialog -->
      <app-dialog [open]="showSavePresetDialog()" (openChange)="showSavePresetDialog.set($event)">
        <app-dialog-header>
          <h2>Save Filter Preset</h2>
          <p>Give your filter configuration a name to save it for future use.</p>
        </app-dialog-header>

        <app-dialog-content>
          <app-input
            placeholder="Enter preset name (e.g., 'Fashion Micro-Influencers')"
            [(ngModel)]="presetName"
          />

          @if (presetService.presets().length > 0) {
            <div class="existing-presets">
              <label class="filter-label">Saved Presets ({{ presetService.presets().length }})</label>
              <div class="preset-list">
                @for (preset of presetService.presets(); track preset.id) {
                  <div class="preset-item">
                    <span>{{ preset.name }}</span>
                    <button class="delete-btn" (click)="deletePreset(preset.id)">
                      &times;
                    </button>
                  </div>
                }
              </div>
            </div>
          }
        </app-dialog-content>

        <app-dialog-footer>
          <app-button variant="outline" (onClick)="showSavePresetDialog.set(false)">
            Cancel
          </app-button>
          <app-button (onClick)="savePreset()">
            Save Preset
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
      margin-bottom: 2rem;
    }

    .page-header h1 {
      font-size: 2.25rem;
      font-weight: 700;
      color: white;
      margin: 0 0 0.5rem;
    }

    .page-header p {
      color: #9ca3af;
      margin: 0;
    }

    .search-section {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .search-input-wrapper {
      flex: 1;
      min-width: 200px;
      position: relative;
    }

    .search-icon {
      position: absolute;
      left: 0.75rem;
      top: 50%;
      transform: translateY(-50%);
      width: 1.25rem;
      height: 1.25rem;
      color: #9ca3af;
      stroke-width: 2;
    }

    .search-input {
      width: 100%;
      height: 2.5rem;
      padding: 0.5rem 0.75rem 0.5rem 2.5rem;
      background: #2a1a4a;
      border: 1px solid rgba(140, 93, 252, 0.3);
      border-radius: 0.5rem;
      color: white;
      font-size: 0.875rem;
      outline: none;
    }

    .search-input::placeholder {
      color: #9ca3af;
    }

    .search-input:focus {
      border-color: #8c5dfc;
    }

    .btn-icon {
      width: 1rem;
      height: 1rem;
      margin-right: 0.5rem;
      stroke-width: 2;
    }

    .filters-content {
      padding: 1.5rem;
    }

    .filters-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }

    .full-width {
      grid-column: span 2;
    }

    .checkbox-group {
      display: flex;
      align-items: center;
      padding-top: 1.5rem;
    }

    .perfect-match-label::before {
      content: '';
      margin-right: 0.25rem;
    }

    .filter-label {
      display: block;
      font-size: 0.875rem;
      font-weight: 500;
      color: white;
      margin-bottom: 0.5rem;
    }

    .range-inputs {
      display: flex;
      gap: 1rem;
    }

    .range-inputs input {
      flex: 1;
    }

    .more-filters {
      margin-top: 1.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid rgba(140, 93, 252, 0.2);
    }

    .collaboration-types {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 0.5rem;
    }

    .sorting-section {
      margin-top: 1.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid rgba(140, 93, 252, 0.2);
    }

    .sort-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .results-count {
      margin-bottom: 1rem;
    }

    .results-count p {
      color: #9ca3af;
      margin: 0;
    }

    .creators-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }

    .no-results {
      grid-column: 1 / -1;
      text-align: center;
      padding: 3rem;
    }

    .no-results p {
      color: #9ca3af;
      font-size: 1.125rem;
      margin-bottom: 1rem;
    }

    .existing-presets {
      margin-top: 1rem;
    }

    .preset-list {
      max-height: 200px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .preset-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.5rem 0.75rem;
      background: #1a0e37;
      border: 1px solid rgba(140, 93, 252, 0.2);
      border-radius: 0.5rem;
    }

    .preset-item span {
      font-size: 0.875rem;
      color: white;
    }

    .delete-btn {
      background: transparent;
      border: none;
      color: #ef4444;
      font-size: 1.25rem;
      cursor: pointer;
      padding: 0 0.25rem;
      line-height: 1;
    }

    .delete-btn:hover {
      color: #f87171;
    }

    @media (max-width: 1024px) {
      .filters-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .creators-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    @media (max-width: 768px) {
      .filters-grid {
        grid-template-columns: 1fr;
      }

      .full-width {
        grid-column: span 1;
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
export class DiscoverCreatorsComponent {
  private router = inject(Router);
  protected presetService = inject(FilterPresetService);
  private matchScoreService = inject(MatchScoreService);
  private toastService = inject(ToastService);

  // Filter state
  searchQuery = '';
  showFilters = signal(true);
  showMoreFilters = signal(false);
  showSavePresetDialog = signal(false);

  contentType = 'all';
  audienceLocation = '';
  platform = 'all';
  language = 'all';
  engagementRate = 1;
  rating = 'all';
  minProjects = 0;
  availableOnly = false;
  perfectMatchOnly = false;

  followerMin = 0;
  followerMax = 1000000;
  verifiedOnly = false;
  influencerTier = 'all';
  priceMin = '';
  priceMax = '';
  collaborationTypes: string[] = [];

  sortBy = 'engagement';
  selectedPreset = 'none';
  presetName = '';

  locationSuggestions = LOCATION_SUGGESTIONS;
  collaborationTypesList = COLLABORATION_TYPES;

  contentTypeOptions: SelectOption[] = [
    { value: 'all', label: 'All Types' },
    ...NICHES.map(n => ({ value: n, label: n }))
  ];

  platformOptions: SelectOption[] = [
    { value: 'all', label: 'All Platforms' },
    { value: 'instagram', label: 'Instagram' },
    { value: 'tiktok', label: 'TikTok' },
    { value: 'youtube', label: 'YouTube' },
    { value: 'twitch', label: 'Twitch' },
    { value: 'linkedin', label: 'LinkedIn' },
    { value: 'x', label: 'X (Twitter)' }
  ];

  languageOptions: SelectOption[] = [
    { value: 'all', label: 'All Languages' },
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', label: 'German' },
    { value: 'it', label: 'Italian' },
    { value: 'pt', label: 'Portuguese' },
    { value: 'zh', label: 'Chinese' },
    { value: 'ja', label: 'Japanese' },
    { value: 'ko', label: 'Korean' }
  ];

  ratingOptions: SelectOption[] = [
    { value: 'all', label: 'All Ratings' },
    { value: '5', label: '5 Stars' },
    { value: '4', label: '4+ Stars' },
    { value: '3', label: '3+ Stars' }
  ];

  tierOptions: SelectOption[] = [
    { value: 'all', label: 'All Tiers' },
    { value: 'nano', label: 'Nano (1K-10K)' },
    { value: 'micro', label: 'Micro (10K-100K)' },
    { value: 'mid-tier', label: 'Mid-tier (100K-500K)' },
    { value: 'macro', label: 'Macro (500K-1M)' },
    { value: 'celebrity', label: 'Celebrity (1M+)' }
  ];

  sortOptions = [
    { value: 'engagement', label: 'Highest Engagement' },
    { value: 'rating', label: 'Top Rated' },
    { value: 'projects', label: 'Most Active' },
    { value: 'budget-low', label: 'Budget: Low -> High' },
    { value: 'budget-high', label: 'Budget: High -> Low' },
    { value: 'match-high', label: 'Best Match First' }
  ];

  presetOptions = computed<SelectOption[]>(() => [
    { value: 'none', label: 'Select Preset' },
    ...this.presetService.presets().map(p => ({ value: p.id, label: p.name }))
  ]);

  filteredInfluencers = computed(() => {
    let results = [...MOCK_INFLUENCERS];

    // Apply filters
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      results = results.filter(inf =>
        inf.name.toLowerCase().includes(query) ||
        inf.niche.toLowerCase().includes(query)
      );
    }

    if (this.contentType !== 'all') {
      results = results.filter(inf => inf.niche === this.contentType);
    }

    results = results.filter(inf => inf.engagement >= this.engagementRate);
    results = results.filter(inf => inf.stats.totalCampaigns >= this.minProjects);
    results = results.filter(inf =>
      inf.followers >= this.followerMin && inf.followers <= this.followerMax
    );

    if (this.influencerTier !== 'all') {
      results = results.filter(inf => inf.tier === this.influencerTier);
    }

    if (this.priceMin) {
      results = results.filter(inf => inf.pricing.basic >= parseInt(this.priceMin));
    }

    if (this.priceMax) {
      results = results.filter(inf => inf.pricing.basic <= parseInt(this.priceMax));
    }

    if (this.perfectMatchOnly) {
      results = results.filter(inf => {
        const score = this.matchScoreService.calculateMatchScore({
          creatorNiche: inf.niche,
          creatorCountry: inf.location.split(',').pop()?.trim() || inf.location,
          creatorRating: inf.stats.rating,
          creatorBudgetRange: { min: inf.pricing.basic, max: inf.pricing.premium },
          brandNiche: this.contentType !== 'all' ? this.contentType : undefined,
          brandCountry: this.audienceLocation || undefined,
          brandBudget: this.priceMax ? parseInt(this.priceMax) : undefined
        });
        return score.overall >= 90;
      });
    }

    // Apply sorting
    results.sort((a, b) => {
      switch (this.sortBy) {
        case 'engagement':
          return b.engagement - a.engagement;
        case 'rating':
          return b.stats.rating - a.stats.rating;
        case 'projects':
          return b.stats.totalCampaigns - a.stats.totalCampaigns;
        case 'budget-low':
          return a.pricing.basic - b.pricing.basic;
        case 'budget-high':
          return b.pricing.basic - a.pricing.basic;
        case 'match-high':
          const scoreA = this.calculateMatchScore(a);
          const scoreB = this.calculateMatchScore(b);
          return scoreB - scoreA;
        default:
          return 0;
      }
    });

    return results;
  });

  private calculateMatchScore(inf: Influencer): number {
    return this.matchScoreService.calculateMatchScore({
      creatorNiche: inf.niche,
      creatorCountry: inf.location.split(',').pop()?.trim() || inf.location,
      creatorRating: inf.stats.rating,
      creatorBudgetRange: { min: inf.pricing.basic, max: inf.pricing.premium },
      brandNiche: this.contentType !== 'all' ? this.contentType : undefined,
      brandCountry: this.audienceLocation || undefined,
      brandBudget: this.priceMax ? parseInt(this.priceMax) : undefined
    }).overall;
  }

  toggleCollaborationType(type: string): void {
    if (this.collaborationTypes.includes(type)) {
      this.collaborationTypes = this.collaborationTypes.filter(t => t !== type);
    } else {
      this.collaborationTypes = [...this.collaborationTypes, type];
    }
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.contentType = 'all';
    this.audienceLocation = '';
    this.platform = 'all';
    this.language = 'all';
    this.engagementRate = 1;
    this.rating = 'all';
    this.minProjects = 0;
    this.availableOnly = false;
    this.perfectMatchOnly = false;
    this.followerMin = 0;
    this.followerMax = 1000000;
    this.verifiedOnly = false;
    this.influencerTier = 'all';
    this.priceMin = '';
    this.priceMax = '';
    this.collaborationTypes = [];
    this.selectedPreset = 'none';
  }

  toggleFilters(): void {
  this.showFilters.update(v => !v);
}

toggleMoreFilters(): void {
  this.showMoreFilters.update(v => !v);
}
  savePreset(): void {
    if (!this.presetName.trim()) {
      this.toastService.error('Please enter a preset name');
      return;
    }

    const filters: FilterPresetFilters = {
      contentType: this.contentType,
      audienceLocation: this.audienceLocation,
      platform: this.platform,
      language: this.language,
      engagementRate: [this.engagementRate],
      rating: this.rating,
      minProjects: [this.minProjects],
      availableOnly: this.availableOnly,
      followerRange: [this.followerMin, this.followerMax],
      verifiedOnly: this.verifiedOnly,
      influencerTier: this.influencerTier,
      priceMin: this.priceMin,
      priceMax: this.priceMax,
      collaborationTypes: this.collaborationTypes
    };

    const preset = this.presetService.savePreset(this.presetName, filters);
    this.toastService.success(`Preset "${preset.name}" saved successfully!`);
    this.presetName = '';
    this.showSavePresetDialog.set(false);
  }

  loadPreset(presetId: string): void {
    if (presetId === 'none') return;

    const preset = this.presetService.getPreset(presetId);
    if (!preset) return;

    const { filters } = preset;
    this.contentType = filters.contentType;
    this.audienceLocation = filters.audienceLocation;
    this.platform = filters.platform;
    this.language = filters.language;
    this.engagementRate = filters.engagementRate[0];
    this.rating = filters.rating;
    this.minProjects = filters.minProjects[0];
    this.availableOnly = filters.availableOnly;
    this.followerMin = filters.followerRange[0];
    this.followerMax = filters.followerRange[1];
    this.verifiedOnly = filters.verifiedOnly;
    this.influencerTier = filters.influencerTier;
    this.priceMin = filters.priceMin;
    this.priceMax = filters.priceMax;
    this.collaborationTypes = filters.collaborationTypes;

    this.toastService.success(`Preset "${preset.name}" loaded successfully!`);
  }

  deletePreset(presetId: string): void {
    const preset = this.presetService.getPreset(presetId);
    this.presetService.deletePreset(presetId);
    if (this.selectedPreset === presetId) {
      this.selectedPreset = 'none';
    }
    this.toastService.success(`Preset "${preset?.name}" deleted!`);
  }

  navigateToProfile(influencer: Influencer): void {
    this.router.navigate(['/influencer', influencer.id]);
  }
}
