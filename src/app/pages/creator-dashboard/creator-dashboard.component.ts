import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent, FooterComponent } from '@app/layout';
import { CardComponent, ButtonComponent } from '@shared/components';

@Component({
  selector: 'app-creator-dashboard',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent, CardComponent, ButtonComponent],
  template: `
    <div class="page-container">
      <app-navbar [isLoggedIn]="true" userName="Emma Chen" />
      <main class="main-content">
        <div class="page-header">
          <h1>Creator Dashboard</h1>
          <p>Manage your campaigns and earnings</p>
        </div>
        <div class="stats-grid">
          <app-card><div class="stat-card"><span class="stat-value">12</span><span class="stat-label">Active Campaigns</span></div></app-card>
          <app-card><div class="stat-card"><span class="stat-value">$4,850</span><span class="stat-label">This Month</span></div></app-card>
          <app-card><div class="stat-card"><span class="stat-value">95%</span><span class="stat-label">Completion Rate</span></div></app-card>
          <app-card><div class="stat-card"><span class="stat-value">4.8</span><span class="stat-label">Rating</span></div></app-card>
        </div>
      </main>
      <app-footer />
    </div>
  `,
  styles: [`
    .page-container { min-height: 100vh; display: flex; flex-direction: column; background: #1a0e37; }
    .main-content { flex: 1; max-width: 1280px; margin: 0 auto; padding: 2rem; width: 100%; }
    .page-header { margin-bottom: 2rem; }
    .page-header h1 { font-size: 2rem; font-weight: 700; color: white; margin: 0 0 0.25rem; }
    .page-header p { color: #9ca3af; margin: 0; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
    .stat-card { padding: 1.5rem; text-align: center; }
    .stat-value { display: block; font-size: 2rem; font-weight: 700; color: white; }
    .stat-label { display: block; font-size: 0.875rem; color: #9ca3af; margin-top: 0.25rem; }
    @media (max-width: 768px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } }
  `]
})
export class CreatorDashboardComponent {}
