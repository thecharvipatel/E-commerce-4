import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="max-width: 600px; margin: 0 auto;" class="card">
      <h1 style="margin-bottom: 20px;">Checkout</h1>
      
      <div *ngIf="cartService.cartItems().length === 0">
        <p>Your cart is empty.</p>
        <button class="btn btn-primary" (click)="router.navigate(['/'])">Go Shopping</button>
      </div>

      <div *ngIf="!authService.getToken()">
        <p style="color: var(--danger);">You must be logged in to place an order. However, since there is no public registration in this demo, you can login as Admin and mock a normal user for testing.</p>
        <button class="btn btn-primary" (click)="router.navigate(['/admin-login'])">Login</button>
      </div>

      <form (ngSubmit)="placeOrder()" *ngIf="cartService.cartItems().length > 0 && authService.getToken()">
        <h3 style="margin-bottom: 15px;">Shipping Address</h3>
        
        <div class="form-group">
          <label>Address</label>
          <input type="text" class="form-control" [(ngModel)]="shippingAddress.address" name="address" required>
        </div>
        <div class="form-group">
          <label>City</label>
          <input type="text" class="form-control" [(ngModel)]="shippingAddress.city" name="city" required>
        </div>
        <div class="form-group">
          <label>Postal Code</label>
          <input type="text" class="form-control" [(ngModel)]="shippingAddress.postalCode" name="postalCode" required>
        </div>
        <div class="form-group">
          <label>Country</label>
          <input type="text" class="form-control" [(ngModel)]="shippingAddress.country" name="country" required>
        </div>
        
        <h3 style="margin: 30px 0 15px 0;">Payment Method</h3>
        <div class="form-group">
          <label style="display: block; margin-bottom: 10px;">
            <input type="radio" name="paymentMethod" value="COD" [(ngModel)]="paymentMethod"> Cash On Delivery (COD)
          </label>
          <label style="display: block; margin-bottom: 10px;">
            <input type="radio" name="paymentMethod" value="PayPal" [(ngModel)]="paymentMethod"> PayPal
          </label>
        </div>

        <div style="border-top: 1px solid #ccc; padding-top: 20px; margin-top: 20px;">
          <h3 style="margin: 0 0 15px 0;">Order Summary</h3>
          <p>Items: ₹{{cartService.getTotalPrice()}}</p>
          <h2 style="color: var(--primary-color);">Total: ₹{{totalPrice}}</h2>
          
          <div *ngIf="paymentMethod === 'PayPal'" style="background: #f1f2f6; padding: 15px; border-radius: 8px; margin-bottom: 20px; text-align: center;">
             PayPal Checkout Mock UI <br>
             <button type="button" class="btn" style="background: #ffc439; color: black; margin-top: 10px; width: 100%;">Pay with PayPal</button>
             <p style="font-size: 0.8rem; margin-top: 5px;">This is a demonstration mockup.</p>
          </div>

          <button type="submit" class="btn btn-primary" style="width: 100%; font-size: 1.1rem; padding: 12px;">Place Order</button>
        </div>
      </form>
    </div>
  `
})
export class CheckoutComponent {
  cartService = inject(CartService);
  orderService = inject(OrderService);
  authService = inject(AuthService);
  router = inject(Router);

  shippingAddress = { address: '123 Main St', city: 'Tech City', postalCode: '10001', country: 'US' };
  paymentMethod = 'COD';

  get totalPrice() {
    return this.cartService.getTotalPrice();
  }

  placeOrder() {
    const orderItems = this.cartService.cartItems().map(item => ({
      name: item.name,
      qty: item.qty,
      image: item.image,
      price: item.price,
      product: item._id
    }));

    const orderData = {
      orderItems,
      shippingAddress: this.shippingAddress,
      paymentMethod: this.paymentMethod,
      itemsPrice: this.totalPrice,
      taxPrice: 0,
      shippingPrice: 0,
      totalPrice: this.totalPrice
    };

    this.orderService.createOrder(orderData).subscribe({
      next: (res) => {
        alert('Order placed successfully!');
        this.cartService.clearCart();
        this.router.navigate(['/']);
      },
      error: (err) => {
        alert('Failed to place order. ' + (err.error?.message || err.message));
      }
    });
  }
}
