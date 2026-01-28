import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { NavbarComponent, FooterComponent } from '@app/layout';
import { ButtonComponent, CardComponent } from '@shared/components';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    FooterComponent,
    ButtonComponent,
    CardComponent
  ],
  template: `
    <div class="page-container">
      <app-navbar [isLoggedIn]="false" />

      <main class="main-content">
        <app-card>
          <div class="not-found-content">
            <div class="error-code">404</div>
            <h1>Page Not Found</h1>
            <p>The page you're looking for doesn't exist or has been moved.</p>
            <div class="actions">
              <app-button (onClick)="navigateHome()">
                Go to Homepage
              </app-button>
              <app-button variant="outline" (onClick)="navigateToDiscover()">
                Discover Creators
              </app-button>
            </div>
          </div>
        </app-card>
      </main>

      <app-footer />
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
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
    }

    .not-found-content {
      padding: 4rem;
      text-align: center;
    }

    .error-code {
      font-size: 8rem;
      font-weight: 700;
      background: linear-gradient(to right, #8c5dfc, #a449ff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      line-height: 1;
    }

    h1 {
      font-size: 2rem;
      font-weight: 700;
      color: white;
      margin: 1rem 0 0.5rem;
    }

    p {
      color: #9ca3af;
      font-size: 1.125rem;
      margin: 0 0 2rem;
    }

    .actions {
      display: flex;
      justify-content: center;
      gap: 1rem;
    }

    @media (max-width: 480px) {
      .error-code {
        font-size: 5rem;
      }

      .not-found-content {
        padding: 2rem;
      }

      .actions {
        flex-direction: column;
      }
    }
  `]
})
export class NotFoundComponent {
  private router = inject(Router);

  navigateHome(): void {
    this.router.navigate(['/']);
  }

  navigateToDiscover(): void {
    this.router.navigate(['/discover']);
  }
}
