import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="max-width: 800px; margin: 0 auto;">
      <h1>My Orders / Tracking</h1>
      
      <div *ngIf="loading">Loading orders...</div>
      
      <div *ngIf="!loading && orders.length === 0" class="card" style="text-align: center; padding: 40px;">
        <p>You have no orders yet.</p>
      </div>

      <div class="card" *ngFor="let order of orders" style="margin-bottom: 20px;">
        <h3>Order ID: {{order._id}}</h3>
        <p style="color: #636e72;">Placed on: {{order.createdAt | date}}</p>
        
        <div style="display: flex; justify-content: space-between; align-items: center; background: #f1f2f6; padding: 15px; border-radius: 8px; margin: 15px 0;">
          <div>
            <strong>Tracking Status:</strong>
            <span [ngStyle]="{'color': getStatusColor(order.status), 'font-weight': 'bold', 'margin-left': '10px'}">
              {{order.status}}
            </span>
          </div>
          <div style="font-size: 1.2rem; font-weight: bold;">
            Total: ₹{{order.totalPrice}}
          </div>
        </div>

        <h4>Items:</h4>
        <div *ngFor="let item of order.orderItems" style="display: flex; align-items: center; margin-bottom: 10px;">
          <img [src]="'http://localhost:5000' + item.image" style="width: 50px; height: 50px; border-radius: 4px; object-fit: cover; margin-right: 15px;">
          <div>
            <span style="font-weight: 600;">{{item.name}}</span><br>
            <span style="font-size: 0.9rem; color: #636e72;">Qty: {{item.qty}} | ₹{{item.price}}</span>
          </div>
        </div>
      </div>
    </div>
  `
})
export class OrdersComponent implements OnInit {
  http = inject(HttpClient);
  authService = inject(AuthService);
  
  orders: any[] = [];
  loading = true;

  ngOnInit() {
    this.http.get<any[]>('http://localhost:5000/api/orders/mine').subscribe({
      next: (data) => {
        this.orders = data.reverse();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  getStatusColor(status: string) {
    if (status === 'Delivered') return 'var(--success)';
    if (status === 'Shipped') return 'var(--primary-color)';
    return '#f39c12'; // Processing
  }
}
