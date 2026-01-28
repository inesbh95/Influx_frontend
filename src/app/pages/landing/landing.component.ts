import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { NavbarComponent, FooterComponent } from '@app/layout';
import { ButtonComponent, CardComponent, BadgeComponent } from '@shared/components';

@Component({
  selector: 'app-landing',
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
        <!-- Hero Section -->
        <section class="hero-section">
          <div class="hero-content">
            <app-badge variant="secondary">Influencer Marketing Platform</app-badge>
            <h1 class="hero-title">
              Connect Brands with
              <span class="gradient-text">Influential Creators</span>
            </h1>
            <p class="hero-description">
              Discover authentic creators, build powerful campaigns, and grow your brand
              with data-driven influencer marketing.
            </p>
            <div class="hero-actions">
              <app-button size="lg" (onClick)="navigateTo('/discover')">
                Discover Creators
              </app-button>
              <app-button variant="outline" size="lg" (onClick)="navigateTo('/pricing')">
                View Pricing
              </app-button>
            </div>

            <div class="hero-stats">
              <div class="stat-item">
                <span class="stat-value">10K+</span>
                <span class="stat-label">Creators</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">500+</span>
                <span class="stat-label">Brands</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">95%</span>
                <span class="stat-label">Success Rate</span>
              </div>
            </div>
          </div>

          <div class="hero-visual">
            <div class="hero-image-wrapper">
              <div class="floating-card card-1">
                <div class="mini-avatar"></div>
                <div class="mini-content">
                  <div class="mini-name"></div>
                  <div class="mini-stat"></div>
                </div>
              </div>
              <div class="floating-card card-2">
                <div class="mini-avatar"></div>
                <div class="mini-content">
                  <div class="mini-name"></div>
                  <div class="mini-stat"></div>
                </div>
              </div>
              <div class="floating-card card-3">
                <div class="mini-avatar"></div>
                <div class="mini-content">
                  <div class="mini-name"></div>
                  <div class="mini-stat"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Features Section -->
        <section class="features-section">
          <div class="section-header">
            <h2>Why Choose Influx?</h2>
            <p>Everything you need for successful influencer campaigns</p>
          </div>

          <div class="features-grid">
            <app-card [hoverable]="true">
              <div class="feature-content">
                <div class="feature-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="11" cy="11" r="8"/>
                    <path d="m21 21-4.3-4.3"/>
                  </svg>
                </div>
                <h3>Smart Discovery</h3>
                <p>Find the perfect creators using AI-powered matching and advanced filters.</p>
              </div>
            </app-card>

            <app-card [hoverable]="true">
              <div class="feature-content">
                <div class="feature-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M3 3v18h18"/>
                    <path d="m19 9-5 5-4-4-3 3"/>
                  </svg>
                </div>
                <h3>Real Analytics</h3>
                <p>Track campaign performance with detailed metrics and ROI insights.</p>
              </div>
            </app-card>

            <app-card [hoverable]="true">
              <div class="feature-content">
                <div class="feature-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
                  </svg>
                </div>
                <h3>Secure Payments</h3>
                <p>Safe escrow payments and transparent pricing for all collaborations.</p>
              </div>
            </app-card>

            <app-card [hoverable]="true">
              <div class="feature-content">
                <div class="feature-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <h3>Easy Collaboration</h3>
                <p>Built-in messaging and campaign management tools for seamless workflows.</p>
              </div>
            </app-card>
          </div>
        </section>

        <!-- CTA Section -->
        <section class="cta-section">
          <app-card>
            <div class="cta-content">
              <h2>Ready to grow your brand?</h2>
              <p>Join thousands of brands and creators on Influx</p>
              <div class="cta-actions">
                <app-button size="lg" (onClick)="navigateTo('/signup')">
                  Get Started Free
                </app-button>
                <app-button variant="outline" size="lg" (onClick)="navigateTo('/early-access')">
                  Request Early Access
                </app-button>
              </div>
            </div>
          </app-card>
        </section>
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

    /* Hero Section */
    .hero-section {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
      padding: 4rem 0;
    }

    .hero-content {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .hero-title {
      font-size: 3.5rem;
      font-weight: 700;
      color: white;
      line-height: 1.1;
      margin: 0;
    }

    .gradient-text {
      background: linear-gradient(to right, #8c5dfc, #a449ff, #00d4ff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .hero-description {
      font-size: 1.125rem;
      color: #9ca3af;
      line-height: 1.6;
      margin: 0;
    }

    .hero-actions {
      display: flex;
      gap: 1rem;
    }

    .hero-stats {
      display: flex;
      gap: 3rem;
      margin-top: 2rem;
    }

    .stat-item {
      display: flex;
      flex-direction: column;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 700;
      color: white;
    }

    .stat-label {
      font-size: 0.875rem;
      color: #9ca3af;
    }

    .hero-visual {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .hero-image-wrapper {
      position: relative;
      width: 100%;
      height: 400px;
    }

    .floating-card {
      position: absolute;
      background: linear-gradient(to bottom right, rgba(42, 26, 74, 0.9), rgba(26, 14, 55, 0.9));
      border: 1px solid rgba(140, 93, 252, 0.3);
      border-radius: 0.75rem;
      padding: 1rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      animation: float 3s ease-in-out infinite;
    }

    .card-1 {
      top: 20%;
      left: 10%;
      animation-delay: 0s;
    }

    .card-2 {
      top: 50%;
      right: 10%;
      animation-delay: 1s;
    }

    .card-3 {
      bottom: 15%;
      left: 30%;
      animation-delay: 2s;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    .mini-avatar {
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      background: linear-gradient(to right, #8c5dfc, #a449ff);
    }

    .mini-content {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .mini-name {
      width: 80px;
      height: 12px;
      background: rgba(255, 255, 255, 0.3);
      border-radius: 4px;
    }

    .mini-stat {
      width: 50px;
      height: 10px;
      background: rgba(140, 93, 252, 0.5);
      border-radius: 4px;
    }

    /* Features Section */
    .features-section {
      padding: 4rem 0;
    }

    .section-header {
      text-align: center;
      margin-bottom: 3rem;
    }

    .section-header h2 {
      font-size: 2.25rem;
      font-weight: 700;
      color: white;
      margin: 0 0 0.5rem;
    }

    .section-header p {
      font-size: 1.125rem;
      color: #9ca3af;
      margin: 0;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }

    .feature-content {
      padding: 1.5rem;
      text-align: center;
    }

    .feature-icon {
      width: 3rem;
      height: 3rem;
      margin: 0 auto 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(140, 93, 252, 0.2);
      border-radius: 0.75rem;
    }

    .feature-icon svg {
      width: 1.5rem;
      height: 1.5rem;
      stroke: #8c5dfc;
      stroke-width: 2;
    }

    .feature-content h3 {
      font-size: 1.125rem;
      font-weight: 600;
      color: white;
      margin: 0 0 0.5rem;
    }

    .feature-content p {
      font-size: 0.875rem;
      color: #9ca3af;
      margin: 0;
    }

    /* CTA Section */
    .cta-section {
      padding: 4rem 0;
    }

    .cta-content {
      padding: 3rem;
      text-align: center;
      background: linear-gradient(to right, rgba(140, 93, 252, 0.1), rgba(164, 73, 255, 0.1));
      border-radius: 0.75rem;
    }

    .cta-content h2 {
      font-size: 2rem;
      font-weight: 700;
      color: white;
      margin: 0 0 0.5rem;
    }

    .cta-content p {
      font-size: 1.125rem;
      color: #9ca3af;
      margin: 0 0 1.5rem;
    }

    .cta-actions {
      display: flex;
      justify-content: center;
      gap: 1rem;
    }

    @media (max-width: 1024px) {
      .hero-section {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .hero-content {
        align-items: center;
      }

      .hero-stats {
        justify-content: center;
      }

      .hero-visual {
        display: none;
      }

      .features-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .hero-title {
        font-size: 2.5rem;
      }

      .features-grid {
        grid-template-columns: 1fr;
      }

      .cta-actions {
        flex-direction: column;
      }
    }
  `]
})
export class LandingComponent {
  private router = inject(Router);

  navigateTo(path: string): void {
    this.router.navigate([path]);
  }
}
