import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cartItems = signal<any[]>([]);

  constructor() {
    this.loadCart();
  }

  addToCart(product: any) {
    this.cartItems.update(items => {
      const existing = items.find(i => i._id === product._id);
      if (existing) {
        existing.qty += 1;
        return [...items];
      }
      return [...items, { ...product, qty: 1 }];
    });
    this.saveCart();
  }

  removeFromCart(productId: string) {
    this.cartItems.update(items => items.filter(i => i._id !== productId));
    this.saveCart();
  }

  clearCart() {
    this.cartItems.set([]);
    this.saveCart();
  }

  getTotalPrice() {
    return this.cartItems().reduce((acc, item) => acc + item.price * item.qty, 0);
  }

  private saveCart() {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('cartItems', JSON.stringify(this.cartItems()));
    }
  }

  private loadCart() {
    if (typeof localStorage !== 'undefined') {
      const items = localStorage.getItem('cartItems');
      if (items) {
        this.cartItems.set(JSON.parse(items));
      }
    }
  }
}
