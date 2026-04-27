import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div style="max-width: 800px; margin: 0 auto;">
      <h1>Admin Dashboard</h1>
      <p style="color: #636e72; margin-bottom: 30px;">Welcome to the Electro admin panel. Manage your store from here.</p>
      
      <div class="grid">
        <div class="card" style="text-align: center; cursor: pointer;" routerLink="/admin/add-product">
          <h2>Add New Product</h2>
          <p>Upload images and set pricing.</p>
          <button class="btn btn-primary" style="margin-top: 15px;">Go</button>
        </div>

        <div class="card" style="text-align: center; cursor: pointer;" routerLink="/admin/orders">
          <h2>Manage Orders</h2>
          <p>Update order tracking status.</p>
          <button class="btn btn-primary" style="margin-top: 15px;">Go</button>
        </div>

        <div class="card" style="text-align: center; cursor: pointer;" routerLink="/">
          <h2>View Storefront</h2>
          <p>See the client view of products.</p>
          <button class="btn btn-primary" style="margin-top: 15px;">Go</button>
        </div>
      </div>
    </div>
  `
})
export class AdminDashboardComponent {}
