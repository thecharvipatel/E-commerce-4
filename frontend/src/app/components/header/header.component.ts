import { Component, OnInit, inject, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="header-container" [class.scrolled]="isScrolled">
      <nav class="navbar-content">
        <div class="logo">
          <a routerLink="/" style="margin: 0; display: flex; align-items: center;">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 28px; height: 28px; margin-right: 8px;">
              <path d="M13 22L4 12H11L11 2L20 12H13L13 22Z" fill="url(#paint0_linear_1_2)" stroke="url(#paint0_linear_1_2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <defs>
                <linearGradient id="paint0_linear_1_2" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#00cec9"/>
                  <stop offset="1" stop-color="#6c5ce7"/>
                </linearGradient>
              </defs>
            </svg>
            ELECTRO
          </a>
        </div>
        <div class="nav-links">
          <a routerLink="/" routerLinkActive="active-link" [routerLinkActiveOptions]="{exact: true}">Home</a>
          <a routerLink="/shop" routerLinkActive="active-link">Shop</a>
          
          <div class="divider"></div>
          
          <a routerLink="/cart" class="icon-link" routerLinkActive="active-link">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
            <span class="badge" *ngIf="cartItemCount > 0">{{cartItemCount}}</span>
          </a>
          
          <a routerLink="/orders" *ngIf="userInfo && !isAdmin" routerLinkActive="active-link">My Orders</a>
          <a routerLink="/admin" *ngIf="isAdmin" class="admin-badge">Admin Panel</a>
          <a routerLink="/login" *ngIf="!userInfo" class="login-btn">Sign In</a>
          <a style="cursor: pointer;" (click)="logout()" *ngIf="userInfo" class="login-btn logout">Log Out</a>
        </div>
      </nav>
    </header>
  `,
  styles: [`
    .header-container {
      position: sticky;
      top: 0;
      z-index: 1000;
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      transition: all 0.3s ease;
      border-bottom: 1px solid rgba(0,0,0,0.05);
    }
    
    .header-container.scrolled {
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
      background: rgba(255, 255, 255, 0.95);
    }

    .navbar-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 18px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo a {
      font-size: 1.6rem;
      font-weight: 800;
      letter-spacing: -0.5px;
      background: -webkit-linear-gradient(45deg, var(--secondary-color), var(--primary-color));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      text-decoration: none;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 25px;
    }

    .nav-links a {
      color: var(--text-dark);
      text-decoration: none;
      font-weight: 600;
      font-size: 0.95rem;
      position: relative;
      transition: color 0.3s ease;
    }

    .nav-links a:hover {
      color: var(--primary-color);
    }

    .nav-links a::after {
      content: '';
      position: absolute;
      width: 0;
      height: 2px;
      bottom: -6px;
      left: 50%;
      background: var(--primary-color);
      transition: width 0.3s ease, left 0.3s ease;
      border-radius: 2px;
    }

    .nav-links a:hover::after, .active-link::after {
      width: 100%;
      left: 0;
    }
    
    .active-link {
      color: var(--primary-color) !important;
    }

    .divider {
      width: 1px;
      height: 24px;
      background: #e2e8f0;
      margin: 0 5px;
    }

    .icon-link {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
    }
    
    .icon-link::after { display: none !important; }

    .badge {
      background: var(--danger);
      color: white;
      padding: 2px 6px;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 700;
      transform: translateY(-8px);
    }

    .login-btn {
      padding: 8px 20px !important;
      border-radius: 8px;
      background: #f1f2f6;
      color: var(--text-dark) !important;
    }
    .login-btn::after { display: none !important; }
    .login-btn:hover { background: #e2e8f0; color: var(--primary-color) !important; }
    
    .logout:hover { color: var(--danger) !important; }

    .admin-badge {
      background: rgba(108, 92, 231, 0.1);
      color: var(--primary-color) !important;
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 0.85rem !important;
      border: 1px solid rgba(108, 92, 231, 0.2);
    }
    .admin-badge::after { display: none !important; }
  `]
})
export class HeaderComponent implements OnInit {
  cartService = inject(CartService);
  authService = inject(AuthService);
  
  cartItemCount = 0;
  userInfo: any = null;
  isAdmin = false;
  isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 20;
  }

  ngOnInit() {
    this.authService.userInfo$.subscribe(info => {
      this.userInfo = info;
      this.isAdmin = info && info.isAdmin;
    });
  }

  get cartCount() {
    return this.cartService.cartItems().reduce((acc, item) => acc + item.qty, 0);
  }

  ngDoCheck() {
    this.cartItemCount = this.cartCount;
  }

  logout() {
    this.authService.logout();
  }
}
