import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { ToastService } from '@core/services';
import { NavbarComponent, FooterComponent } from '@app/layout';
import { ButtonComponent, CardComponent, InputComponent } from '@shared/components';

@Component({
  selector: 'app-early-access',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NavbarComponent,
    FooterComponent,
    ButtonComponent,
    CardComponent,
    InputComponent
  ],
  template: `
    <div class="page-container">
      <app-navbar [isLoggedIn]="false" />

      <main class="main-content">
        <app-card>
          <div class="early-access-content">
            <h1>Get Early Access</h1>
            <p class="subtitle">Be among the first to experience Influx</p>

            @if (!submitted()) {
              <form (ngSubmit)="onSubmit()" class="form">
                <app-input
                  label="Full Name"
                  placeholder="Enter your full name"
                  [(ngModel)]="name"
                  name="name"
                />

                <app-input
                  label="Email Address"
                  type="email"
                  placeholder="Enter your email"
                  [(ngModel)]="email"
                  name="email"
                />

                <app-input
                  label="Company Name"
                  placeholder="Enter your company name"
                  [(ngModel)]="company"
                  name="company"
                />

                <div class="form-group">
                  <label class="form-label">I am a...</label>
                  <div class="radio-group">
                    <label class="radio-option">
                      <input type="radio" name="userType" value="brand" [(ngModel)]="userType" />
                      <span>Brand / Marketer</span>
                    </label>
                    <label class="radio-option">
                      <input type="radio" name="userType" value="creator" [(ngModel)]="userType" />
                      <span>Creator / Influencer</span>
                    </label>
                  </div>
                </div>

                <app-button type="submit" [fullWidth]="true" [disabled]="!isFormValid()">
                  Request Early Access
                </app-button>
              </form>
            } @else {
              <div class="success-message">
                <div class="success-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                </div>
                <h2>You're on the list!</h2>
                <p>We'll notify you when Influx is ready for you.</p>
                <app-button (onClick)="navigateHome()">
                  Back to Home
                </app-button>
              </div>
            }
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

    .early-access-content {
      padding: 2.5rem;
      max-width: 400px;
      margin: 0 auto;
    }

    h1 {
      font-size: 2rem;
      font-weight: 700;
      color: white;
      margin: 0 0 0.5rem;
      text-align: center;
    }

    .subtitle {
      color: #9ca3af;
      text-align: center;
      margin: 0 0 2rem;
    }

    .form {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .form-label {
      font-size: 0.875rem;
      font-weight: 500;
      color: white;
    }

    .radio-group {
      display: flex;
      gap: 1rem;
    }

    .radio-option {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: #9ca3af;
      cursor: pointer;
    }

    .radio-option input {
      accent-color: #8c5dfc;
    }

    .success-message {
      text-align: center;
    }

    .success-icon {
      width: 4rem;
      height: 4rem;
      margin: 0 auto 1.5rem;
      background: rgba(34, 197, 94, 0.1);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .success-icon svg {
      width: 2rem;
      height: 2rem;
      stroke: #22c55e;
      stroke-width: 2;
    }

    .success-message h2 {
      font-size: 1.5rem;
      font-weight: 600;
      color: white;
      margin: 0 0 0.5rem;
    }

    .success-message p {
      color: #9ca3af;
      margin: 0 0 1.5rem;
    }
  `]
})
export class EarlyAccessComponent {
  private router = inject(Router);
  private toastService = inject(ToastService);

  name = '';
  email = '';
  company = '';
  userType = 'brand';
  submitted = signal(false);

  isFormValid(): boolean {
    return this.name.trim() !== '' && this.email.trim() !== '';
  }

  onSubmit(): void {
    if (this.isFormValid()) {
      this.submitted.set(true);
      this.toastService.success('Successfully submitted!');
    }
  }

  navigateHome(): void {
    this.router.navigate(['/']);
  }
}
