import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="max-width: 1000px; margin: 0 auto;">
      <h1>Manage Orders</h1>
      
      <div *ngIf="loading">Loading orders...</div>

      <div class="card" *ngFor="let order of orders" style="margin-bottom: 20px;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <h3>Order ID: {{order._id}}</h3>
            <p style="color: #636e72; margin: 0;">User: {{order.user?.name}}</p>
          </div>
          <div>
            <strong>Status: </strong>
            <select class="form-control" style="width: 150px; display: inline-block; margin-left: 10px;" 
                    [(ngModel)]="order.status" (change)="updateStatus(order)">
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        </div>
        
        <div style="margin-top: 15px; border-top: 1px solid #eee; padding-top: 15px;">
          <span style="font-weight: bold;">Total: ₹{{order.totalPrice}}</span> | Payment: {{order.paymentMethod}}
        </div>
      </div>
    </div>
  `
})
export class AdminOrdersComponent implements OnInit {
  http = inject(HttpClient);
  
  orders: any[] = [];
  loading = true;

  ngOnInit() {
    this.http.get<any[]>('http://localhost:5000/api/orders').subscribe({
      next: (data) => {
        this.orders = data.reverse();
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  updateStatus(order: any) {
    this.http.put(`http://localhost:5000/api/orders/${order._id}/status`, { status: order.status }).subscribe({
      next: () => alert('Status updated successfully!'),
      error: () => alert('Failed to update status.')
    });
  }
}
