import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div style="max-width: 400px; margin: 50px auto;" class="card">
      <h2 style="text-align: center; margin-bottom: 10px;">Sign In</h2>
      <p style="text-align: center; color: #636e72; margin-bottom: 25px;">Welcome back! Please enter your details.</p>
      
      <div *ngIf="error" style="color: var(--danger); text-align: center; margin-bottom: 15px; padding: 10px; background: rgba(214, 48, 49, 0.1); border-radius: 8px;">
        {{error}}
      </div>
      
      <form (ngSubmit)="login()">
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" class="form-control" [(ngModel)]="email" name="email" placeholder="Enter your email" required>
        </div>
        <div class="form-group">
          <label>Password</label>
          <input type="password" class="form-control" [(ngModel)]="password" name="password" placeholder="••••••••" required>
        </div>
        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 10px; padding: 12px;" [disabled]="loading">
          {{ loading ? 'Signing in...' : 'Sign In' }}
        </button>
      </form>
      
      <div style="text-align: center; margin-top: 25px; border-top: 1px solid #eee; padding-top: 20px;">
        <p style="font-size: 0.9rem; color: #636e72; margin-bottom: 5px;">New to Electro?</p>
        <a routerLink="/register" style="color: var(--primary-color); font-weight: 700; text-decoration: none; font-size: 1rem;">Create an Account</a>
      </div>
      
      <p style="text-align: center; margin-top: 20px; font-size: 0.8rem; color: #b2bec3;">
        For testing: admin&#64;electro.com / admin123
      </p>
    </div>
  `
})
export class LoginComponent {
  authService = inject(AuthService);
  router = inject(Router);

  email = '';
  password = '';
  error = '';
  loading = false;

  login() {
    this.loading = true;
    this.error = '';
    this.authService.login(this.email, this.password).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.isAdmin) {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: (err: any) => {
        this.loading = false;
        this.error = err.error?.message || 'Login failed. Please check your credentials.';
      }
    });
  }
}
