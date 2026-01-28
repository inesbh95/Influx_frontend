import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/landing/landing.component').then(m => m.LandingComponent)
  },
  {
    path: 'discover',
    loadComponent: () => import('./pages/discover-creators/discover-creators.component').then(m => m.DiscoverCreatorsComponent)
  },
  {
    path: 'favourites',
    loadComponent: () => import('./pages/favourites/favourites.component').then(m => m.FavouritesComponent)
  },
  {
    path: 'influencer/:id',
    loadComponent: () => import('./pages/influencer-profile/influencer-profile.component').then(m => m.InfluencerProfileComponent)
  },
  {
    path: 'pricing',
    loadComponent: () => import('./pages/pricing/pricing.component').then(m => m.PricingComponent)
  },
  {
    path: 'early-access',
    loadComponent: () => import('./pages/early-access/early-access.component').then(m => m.EarlyAccessComponent)
  },
  {
    path: 'signup',
    loadComponent: () => import('./pages/signup/signup.component').then(m => m.SignupComponent)
  },
  {
    path: 'brand/dashboard',
    loadComponent: () => import('./pages/brand-dashboard/brand-dashboard.component').then(m => m.BrandDashboardComponent)
  },
  {
    path: 'brand/profile',
    loadComponent: () => import('./pages/brand-profile/brand-profile.component').then(m => m.BrandProfileComponent)
  },
  {
    path: 'creator/dashboard',
    loadComponent: () => import('./pages/creator-dashboard/creator-dashboard.component').then(m => m.CreatorDashboardComponent)
  },
  {
    path: 'creator/profile',
    loadComponent: () => import('./pages/creator-profile/creator-profile.component').then(m => m.CreatorProfileComponent)
  },
  {
    path: 'campaign/:id',
    loadComponent: () => import('./pages/campaign-overview/campaign-overview.component').then(m => m.CampaignOverviewComponent)
  },
  {
    path: '404',
    loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent)
  },
  {
    path: '**',
    redirectTo: '404'
  }
];
