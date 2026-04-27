import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="max-width: 800px; margin: 0 auto;">
      <h1 style="margin-bottom: 20px;">Shopping Cart</h1>
      
      <div *ngIf="cartService.cartItems().length === 0" style="text-align: center; padding: 40px; background: white; border-radius: 8px;">
        <h3>Your cart is empty.</h3>
        <button class="btn btn-primary" (click)="router.navigate(['/'])">Go Shopping</button>
      </div>

      <div *ngIf="cartService.cartItems().length > 0">
        <div class="card" style="margin-bottom: 15px; display: flex; align-items: center; justify-content: space-between;" *ngFor="let item of cartService.cartItems()">
          <div style="display: flex; align-items: center;">
            <img [src]="'http://localhost:5000' + item.image" [alt]="item.name" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px; margin-right: 20px;">
            <div>
              <h4 style="margin: 0 0 5px 0;">{{item.name}}</h4>
              <p style="margin: 0; color: #636e72;">₹{{item.price}} x {{item.qty}}</p>
            </div>
          </div>
          <div>
            <span style="font-size: 1.2rem; font-weight: bold; margin-right: 20px;">₹{{item.price * item.qty}}</span>
            <button class="btn btn-danger" (click)="cartService.removeFromCart(item._id)">Remove</button>
          </div>
        </div>
        
        <div style="text-align: right; margin-top: 30px;">
          <h2 style="margin-bottom: 15px;">Total: ₹{{cartService.getTotalPrice()}}</h2>
          <button class="btn btn-primary" style="font-size: 1.1rem; padding: 12px 30px;" (click)="router.navigate(['/checkout'])">Proceed to Checkout</button>
        </div>
      </div>
    </div>
  `
})
export class CartComponent {
  cartService = inject(CartService);
  router = inject(Router);
}
