import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from '@shared/components';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent],
  template: `
    <nav class="navbar">
      <div class="navbar-container">
        <a routerLink="/" class="navbar-brand">
          <span class="brand-text">Influx</span>
        </a>

        <div class="navbar-links" [class.mobile-open]="mobileMenuOpen">
          <a routerLink="/discover" routerLinkActive="active" class="nav-link">
            Discover
          </a>
          <a routerLink="/pricing" routerLinkActive="active" class="nav-link">
            Pricing
          </a>
          @if (isLoggedIn) {
            <a routerLink="/favourites" routerLinkActive="active" class="nav-link">
              Favourites
            </a>
            <a routerLink="/brand/dashboard" routerLinkActive="active" class="nav-link">
              Dashboard
            </a>
          }
        </div>

        <div class="navbar-actions">
          @if (isLoggedIn) {
            <div class="user-info">
              <span class="user-name">{{ userName }}</span>
              <button class="avatar-button" (click)="toggleUserMenu()">
                <div class="avatar">
                  {{ userName.charAt(0).toUpperCase() }}
                </div>
              </button>
            </div>
          } @else {
            <app-button variant="outline" (onClick)="onAuthClick.emit()">
              Sign In
            </app-button>
            <app-button (onClick)="onAuthClick.emit()">
              Get Started
            </app-button>
          }

          <button class="mobile-toggle" (click)="toggleMobileMenu()">
            <span class="hamburger"></span>
          </button>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: sticky;
      top: 0;
      z-index: 40;
      background: rgba(26, 14, 55, 0.95);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid rgba(140, 93, 252, 0.2);
    }

    .navbar-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 1rem 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .navbar-brand {
      text-decoration: none;
    }

    .brand-text {
      font-size: 1.5rem;
      font-weight: 700;
      background: linear-gradient(to right, #8c5dfc, #a449ff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .navbar-links {
      display: flex;
      align-items: center;
      gap: 2rem;
    }

    .nav-link {
      color: rgba(255, 255, 255, 0.7);
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 500;
      transition: color 0.2s ease;
    }

    .nav-link:hover,
    .nav-link.active {
      color: white;
    }

    .navbar-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .user-name {
      color: white;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .avatar-button {
      background: transparent;
      border: none;
      cursor: pointer;
    }

    .avatar {
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      background: linear-gradient(to right, #8c5dfc, #a449ff);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
    }

    .mobile-toggle {
      display: none;
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
    }

    .hamburger {
      display: block;
      width: 1.5rem;
      height: 2px;
      background: white;
      position: relative;
    }

    .hamburger::before,
    .hamburger::after {
      content: '';
      position: absolute;
      width: 100%;
      height: 2px;
      background: white;
      left: 0;
    }

    .hamburger::before {
      top: -6px;
    }

    .hamburger::after {
      bottom: -6px;
    }

    @media (max-width: 768px) {
      .navbar-links {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(26, 14, 55, 0.98);
        flex-direction: column;
        padding: 1rem 2rem;
        gap: 1rem;
      }

      .navbar-links.mobile-open {
        display: flex;
      }

      .mobile-toggle {
        display: block;
      }

      .user-name {
        display: none;
      }
    }
  `]
})
export class NavbarComponent {
  @Input() isLoggedIn = false;
  @Input() userName = '';
  @Output() onAuthClick = new EventEmitter<void>();

  mobileMenuOpen = false;
  userMenuOpen = false;

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  toggleUserMenu(): void {
    this.userMenuOpen = !this.userMenuOpen;
  }
}
