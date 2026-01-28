import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent, FooterComponent } from '@app/layout';
import { CardComponent, ButtonComponent } from '@shared/components';

@Component({
  selector: 'app-creator-profile',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent, CardComponent, ButtonComponent],
  template: `
    <div class="page-container">
      <app-navbar [isLoggedIn]="true" userName="Emma Chen" />
      <main class="main-content">
        <app-card>
          <div class="profile-content">
            <h1>Creator Profile</h1>
            <p>Manage your creator profile and portfolio</p>
            <app-button>Edit Profile</app-button>
          </div>
        </app-card>
      </main>
      <app-footer />
    </div>
  `,
  styles: [`
    .page-container { min-height: 100vh; display: flex; flex-direction: column; background: #1a0e37; }
    .main-content { flex: 1; max-width: 1280px; margin: 0 auto; padding: 2rem; width: 100%; }
    .profile-content { padding: 2rem; text-align: center; }
    h1 { color: white; margin: 0 0 0.5rem; }
    p { color: #9ca3af; margin: 0 0 1.5rem; }
  `]
})
export class CreatorProfileComponent {}
