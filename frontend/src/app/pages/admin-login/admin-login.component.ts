import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="max-width: 400px; margin: 50px auto;" class="card">
      <h2 style="text-align: center; margin-bottom: 20px;">Admin Login</h2>
      <div *ngIf="error" style="color: var(--danger); text-align: center; margin-bottom: 15px;">{{error}}</div>
      <form (ngSubmit)="login()">
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" class="form-control" [(ngModel)]="email" name="email" required>
        </div>
        <div class="form-group">
          <label>Password</label>
          <input type="password" class="form-control" [(ngModel)]="password" name="password" required>
        </div>
        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 10px;" [disabled]="loading">
          {{ loading ? 'Logging in...' : 'Login' }}
        </button>
      </form>
      <p style="text-align: center; margin-top: 20px; font-size: 0.9rem; color: #636e72;">
        Don't have an account? <a routerLink="/register" style="color: var(--primary-color); font-weight: bold; text-decoration: none;">Sign Up here</a>.
      </p>
      <p style="text-align: center; margin-top: 15px; font-size: 0.8rem; color: #636e72;">Default Admin: admin{{'@'}}electro.com / admin123</p>
    </div>
  `
})
export class AdminLoginComponent {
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
          // If a normal user logs in, redirect to home
          this.router.navigate(['/']);
        }
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Login failed';
      }
    });
  }
}
