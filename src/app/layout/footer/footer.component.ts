import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-grid">
          <div class="footer-brand">
            <span class="brand-text">Influx</span>
            <p class="brand-desc">
              Connect brands with influential creators for impactful marketing campaigns.
            </p>
          </div>

          <div class="footer-links">
            <h4>Platform</h4>
            <a routerLink="/discover">Discover Creators</a>
            <a routerLink="/pricing">Pricing</a>
            <a routerLink="/early-access">Early Access</a>
          </div>

          <div class="footer-links">
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Contact</a>
          </div>

          <div class="footer-links">
            <h4>Legal</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>

        <div class="footer-bottom">
          <p>&copy; {{ currentYear }} Influx. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #0f0821;
      border-top: 1px solid rgba(140, 93, 252, 0.2);
      padding: 3rem 0 1.5rem;
    }

    .footer-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 3rem;
      margin-bottom: 2rem;
    }

    .brand-text {
      font-size: 1.5rem;
      font-weight: 700;
      background: linear-gradient(to right, #8c5dfc, #a449ff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .brand-desc {
      color: #9ca3af;
      font-size: 0.875rem;
      margin-top: 0.75rem;
      max-width: 280px;
    }

    .footer-links h4 {
      color: white;
      font-size: 0.875rem;
      font-weight: 600;
      margin-bottom: 1rem;
    }

    .footer-links a {
      display: block;
      color: #9ca3af;
      text-decoration: none;
      font-size: 0.875rem;
      margin-bottom: 0.5rem;
      transition: color 0.2s ease;
    }

    .footer-links a:hover {
      color: #8c5dfc;
    }

    .footer-bottom {
      padding-top: 1.5rem;
      border-top: 1px solid rgba(140, 93, 252, 0.1);
      text-align: center;
    }

    .footer-bottom p {
      color: #6b7280;
      font-size: 0.875rem;
    }

    @media (max-width: 768px) {
      .footer-grid {
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
      }

      .footer-brand {
        grid-column: span 2;
      }
    }

    @media (max-width: 480px) {
      .footer-grid {
        grid-template-columns: 1fr;
      }

      .footer-brand {
        grid-column: span 1;
      }
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
