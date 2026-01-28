import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { NavbarComponent, FooterComponent } from '@app/layout';
import { ButtonComponent, CardComponent, BadgeComponent } from '@shared/components';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    FooterComponent,
    ButtonComponent,
    CardComponent,
    BadgeComponent
  ],
  template: `
    <div class="page-container">
      <app-navbar [isLoggedIn]="false" />

      <main class="main-content">
        <div class="page-header">
          <h1>Simple, Transparent Pricing</h1>
          <p>Choose the plan that fits your needs</p>
        </div>

        <div class="pricing-grid">
          <!-- Starter Plan -->
          <app-card [hoverable]="true">
            <div class="pricing-card-content">
              <h3>Starter</h3>
              <p class="plan-desc">Perfect for small brands getting started</p>
              <div class="price">
                <span class="amount">$49</span>
                <span class="period">/month</span>
              </div>
              <ul class="features-list">
                <li>Up to 5 campaign slots</li>
                <li>Basic creator search</li>
                <li>Email support</li>
                <li>Basic analytics</li>
              </ul>
              <app-button variant="outline" [fullWidth]="true" (onClick)="navigateTo('/signup')">
                Get Started
              </app-button>
            </div>
          </app-card>

          <!-- Pro Plan -->
          <app-card [hoverable]="true">
            <div class="pricing-card-content featured">
              <app-badge>Most Popular</app-badge>
              <h3>Pro</h3>
              <p class="plan-desc">For growing brands with active campaigns</p>
              <div class="price">
                <span class="amount">$149</span>
                <span class="period">/month</span>
              </div>
              <ul class="features-list">
                <li>Unlimited campaigns</li>
                <li>Advanced creator matching</li>
                <li>Priority support</li>
                <li>Full analytics dashboard</li>
                <li>API access</li>
              </ul>
              <app-button [fullWidth]="true" (onClick)="navigateTo('/signup')">
                Get Started
              </app-button>
            </div>
          </app-card>

          <!-- Enterprise Plan -->
          <app-card [hoverable]="true">
            <div class="pricing-card-content">
              <h3>Enterprise</h3>
              <p class="plan-desc">For large organizations with custom needs</p>
              <div class="price">
                <span class="amount">Custom</span>
              </div>
              <ul class="features-list">
                <li>Everything in Pro</li>
                <li>Dedicated account manager</li>
                <li>Custom integrations</li>
                <li>SLA guarantee</li>
                <li>White-label options</li>
              </ul>
              <app-button variant="outline" [fullWidth]="true">
                Contact Sales
              </app-button>
            </div>
          </app-card>
        </div>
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
      max-width: 1280px;
      margin: 0 auto;
      padding: 2rem;
      width: 100%;
    }

    .page-header {
      text-align: center;
      margin-bottom: 3rem;
    }

    .page-header h1 {
      font-size: 2.5rem;
      font-weight: 700;
      color: white;
      margin: 0 0 0.5rem;
    }

    .page-header p {
      color: #9ca3af;
      font-size: 1.125rem;
      margin: 0;
    }

    .pricing-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
      align-items: stretch;
    }

    .pricing-card-content {
      padding: 2rem;
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .pricing-card-content.featured {
      background: linear-gradient(to bottom, rgba(140, 93, 252, 0.1), transparent);
      border-radius: 0.75rem;
    }

    .pricing-card-content h3 {
      font-size: 1.5rem;
      font-weight: 600;
      color: white;
      margin: 1rem 0 0.5rem;
    }

    .featured h3 {
      margin-top: 0.5rem;
    }

    .plan-desc {
      color: #9ca3af;
      font-size: 0.875rem;
      margin: 0 0 1.5rem;
    }

    .price {
      margin-bottom: 1.5rem;
    }

    .amount {
      font-size: 3rem;
      font-weight: 700;
      color: white;
    }

    .period {
      color: #9ca3af;
      font-size: 1rem;
    }

    .features-list {
      list-style: none;
      padding: 0;
      margin: 0 0 2rem;
      flex: 1;
    }

    .features-list li {
      position: relative;
      padding-left: 1.5rem;
      margin-bottom: 0.75rem;
      color: #9ca3af;
      font-size: 0.875rem;
    }

    .features-list li::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0.5rem;
      width: 0.5rem;
      height: 0.5rem;
      background: #8c5dfc;
      border-radius: 50%;
    }

    @media (max-width: 1024px) {
      .pricing-grid {
        grid-template-columns: 1fr;
        max-width: 400px;
        margin: 0 auto;
      }
    }
  `]
})
export class PricingComponent {
  private router = inject(Router);

  navigateTo(path: string): void {
    this.router.navigate([path]);
  }
}
