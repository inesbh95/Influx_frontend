import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { ToastService } from '@core/services';
import { NavbarComponent, FooterComponent } from '@app/layout';
import { ButtonComponent, CardComponent, InputComponent, CheckboxComponent } from '@shared/components';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NavbarComponent,
    FooterComponent,
    ButtonComponent,
    CardComponent,
    InputComponent,
    CheckboxComponent
  ],
  template: `
    <div class="page-container">
      <app-navbar [isLoggedIn]="false" />

      <main class="main-content">
        <app-card>
          <div class="signup-content">
            <h1>Create Account</h1>
            <p class="subtitle">Join Influx and start your journey</p>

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
                label="Password"
                type="password"
                placeholder="Create a password"
                [(ngModel)]="password"
                name="password"
              />

              <app-input
                label="Confirm Password"
                type="password"
                placeholder="Confirm your password"
                [(ngModel)]="confirmPassword"
                name="confirmPassword"
              />

              <div class="form-group">
                <label class="form-label">Account Type</label>
                <div class="account-types">
                  <button
                    type="button"
                    class="account-type-btn"
                    [class.active]="accountType === 'brand'"
                    (click)="accountType = 'brand'"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                      <polyline points="9 22 9 12 15 12 15 22"/>
                    </svg>
                    <span>Brand</span>
                  </button>
                  <button
                    type="button"
                    class="account-type-btn"
                    [class.active]="accountType === 'creator'"
                    (click)="accountType = 'creator'"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                    <span>Creator</span>
                  </button>
                </div>
              </div>

              <app-checkbox [(ngModel)]="agreeTerms" name="agreeTerms">
                <span class="terms-text">
                  I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
                </span>
              </app-checkbox>

              <app-button type="submit" [fullWidth]="true" [disabled]="!isFormValid()">
                Create Account
              </app-button>

              <p class="login-link">
                Already have an account? <a (click)="navigateTo('/login')">Sign in</a>
              </p>
            </form>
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

    .signup-content {
      padding: 2.5rem;
      width: 100%;
      max-width: 400px;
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

    .account-types {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .account-type-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      padding: 1rem;
      background: rgba(26, 14, 55, 0.5);
      border: 1px solid rgba(140, 93, 252, 0.2);
      border-radius: 0.5rem;
      color: #9ca3af;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .account-type-btn:hover {
      border-color: rgba(140, 93, 252, 0.5);
    }

    .account-type-btn.active {
      background: rgba(140, 93, 252, 0.2);
      border-color: #8c5dfc;
      color: white;
    }

    .account-type-btn svg {
      width: 1.5rem;
      height: 1.5rem;
      stroke-width: 2;
    }

    .terms-text {
      font-size: 0.875rem;
      color: #9ca3af;
    }

    .terms-text a {
      color: #8c5dfc;
      text-decoration: none;
    }

    .terms-text a:hover {
      text-decoration: underline;
    }

    .login-link {
      text-align: center;
      color: #9ca3af;
      font-size: 0.875rem;
      margin: 0;
    }

    .login-link a {
      color: #8c5dfc;
      cursor: pointer;
      text-decoration: none;
    }

    .login-link a:hover {
      text-decoration: underline;
    }
  `]
})
export class SignupComponent {
  private router = inject(Router);
  private toastService = inject(ToastService);

  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  accountType = 'brand';
  agreeTerms = false;

  isFormValid(): boolean {
    return (
      this.name.trim() !== '' &&
      this.email.trim() !== '' &&
      this.password.trim() !== '' &&
      this.password === this.confirmPassword &&
      this.agreeTerms
    );
  }

  onSubmit(): void {
    if (this.isFormValid()) {
      this.toastService.success('Account created successfully!');
      this.router.navigate(['/discover']);
    }
  }

  navigateTo(path: string): void {
    this.router.navigate([path]);
  }
}
