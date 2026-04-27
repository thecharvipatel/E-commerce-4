import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div style="max-width: 400px; margin: 50px auto;" class="card">
      <h2 style="text-align: center; margin-bottom: 20px;">Create an Account</h2>
      <div *ngIf="error" style="color: var(--danger); text-align: center; margin-bottom: 15px;">{{error}}</div>
      <form (ngSubmit)="register()">
        <div class="form-group">
          <label>Full Name</label>
          <input type="text" class="form-control" [(ngModel)]="name" name="name" required>
        </div>
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" class="form-control" [(ngModel)]="email" name="email" required>
        </div>
        <div class="form-group">
          <label>Password</label>
          <input type="password" class="form-control" [(ngModel)]="password" name="password" required>
        </div>
        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 10px;" [disabled]="loading">
          {{ loading ? 'Signing Up...' : 'Sign Up' }}
        </button>
      </form>
      <p style="text-align: center; margin-top: 20px; font-size: 0.9rem; color: #636e72;">
        Already have an account? <a routerLink="/login" style="color: var(--primary-color); font-weight: bold; text-decoration: none;">Sign In here</a>.
      </p>
    </div>
  `
})
export class RegisterComponent {
  authService = inject(AuthService);
  router = inject(Router);

  name = '';
  email = '';
  password = '';
  error = '';
  loading = false;

  register() {
    this.loading = true;
    this.error = '';
    this.authService.register(this.name, this.email, this.password).subscribe({
      next: (res) => {
        this.loading = false;
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Registration failed';
      }
    });
  }
}
