import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">Welcome to Electro.</h1>
        <p class="hero-subtitle">Discover the ultimate collection of premium tech gear and gadgets at unbeatable prices.</p>
        <button class="btn btn-primary" style="padding: 15px 30px; font-size: 1.1rem; border-radius: 30px;" (click)="goToShop()">Shop Now</button>
      </div>
      <div class="hero-adbox">
        <div class="ad-tag">Limited Time Offer</div>
        <img src="https://images.unsplash.com/photo-1603302576837-37561b2e2302?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Special Offer" style="width: 100%; height: 250px; object-fit: cover; border-radius: 12px; margin-bottom: 15px;">
        <h3 style="margin: 0 0 10px 0;">Premium Headphones</h3>
        <p style="color: #636e72; font-size: 0.95rem;">Experience studio-quality sound with our top-rated wireless headphones. Save 20% today!</p>
      </div>
    </div>

    <div style="text-align: center; margin: 50px 0 30px 0;">
      <h2 style="font-size: 2rem; font-weight: 700;">Latest Arrivals</h2>
      <div style="width: 60px; height: 4px; background: var(--primary-color); margin: 10px auto; border-radius: 2px;"></div>
    </div>

    <div *ngIf="loading" style="text-align: center; font-size: 1.2rem;">
      Loading products...
    </div>

    <div *ngIf="error" style="color: var(--danger); text-align: center;">
      {{error}}
    </div>

    <div class="grid" *ngIf="!loading && !error">
      <div class="card" *ngFor="let product of filteredProducts">
        <img [src]="'http://localhost:5000' + product.image" [alt]="product.name" style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 15px;">
        <h3 style="margin: 0 0 10px 0;">{{product.name}}</h3>
        <p style="color: #636e72; font-size: 0.9rem; height: 40px; overflow: hidden;">{{product.description}}</p>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 15px;">
          <span style="font-size: 1.25rem; font-weight: 700; color: var(--primary-color);">₹{{product.price}}</span>
          <button class="btn btn-primary" (click)="addToCart(product)" [disabled]="product.countInStock === 0">
            {{ product.countInStock === 0 ? 'Out of Stock' : 'Add to Cart' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .hero-section {
      display: flex;
      gap: 30px;
      margin-bottom: 60px;
      margin-top: 20px;
      align-items: center;
      flex-wrap: wrap;
    }
    .hero-content {
      flex: 1;
      min-width: 300px;
      padding-right: 20px;
    }
    .hero-title {
      font-size: 3.5rem;
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 20px;
      background: -webkit-linear-gradient(45deg, #2d3436, var(--primary-color));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .hero-subtitle {
      font-size: 1.25rem;
      color: #636e72;
      margin-bottom: 30px;
      line-height: 1.6;
    }
    .hero-adbox {
      flex: 1;
      min-width: 300px;
      background: white;
      padding: 20px;
      border-radius: 16px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.08);
      position: relative;
      border: 1px solid rgba(0,0,0,0.05);
      transition: transform 0.3s ease;
    }
    .hero-adbox:hover {
      transform: translateY(-5px);
    }
    .ad-tag {
      position: absolute;
      top: 35px;
      right: 35px;
      background: var(--danger);
      color: white;
      padding: 4px 12px;
      border-radius: 20px;
      font-weight: 700;
      font-size: 0.8rem;
      box-shadow: 0 4px 10px rgba(214, 48, 49, 0.3);
    }
  `]
})
export class HomeComponent implements OnInit {
  productService = inject(ProductService);
  cartService = inject(CartService);
  router = inject(Router);

  products: any[] = [];
  filteredProducts: any[] = [];
  loading = true;
  error = '';

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        // Show only latest 6 products
        this.filteredProducts = [...data].reverse().slice(0, 6);
        this.loading = false;
      },
      error: (err: any) => {
        this.error = 'Failed to load products. Make sure backend is running.';
        this.loading = false;
      }
    });
  }

  goToShop() {
    this.router.navigate(['/shop']);
  }

  addToCart(product: any) {
    this.cartService.addToCart(product);
  }
}
