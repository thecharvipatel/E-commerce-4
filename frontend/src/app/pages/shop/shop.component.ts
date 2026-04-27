import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="text-align: center; margin-bottom: 30px;">
      <h1 style="font-size: 2.5rem; font-weight: 700;">Shop All Products</h1>
      <p style="color: #636e72;">Browse our entire catalog and filter by category.</p>
    </div>
    
    <div *ngIf="loading" style="text-align: center; font-size: 1.2rem;">
      Loading products...
    </div>

    <div *ngIf="!loading && !error" style="text-align: center; margin-bottom: 30px;">
      <button class="filter-btn" [class.active]="selectedCategory === ''" (click)="filterCategory('')">All</button>
      <button *ngFor="let cat of categories" class="filter-btn" [class.active]="selectedCategory === cat" (click)="filterCategory(cat)">
        {{cat}}
      </button>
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
    .filter-btn {
      padding: 8px 20px;
      margin: 0 5px 10px 5px;
      background: white;
      border: 1px solid #ddd;
      border-radius: 20px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
      font-family: 'Inter', sans-serif;
    }
    .filter-btn:hover {
      border-color: var(--primary-color);
      color: var(--primary-color);
    }
    .filter-btn.active {
      background: var(--primary-color);
      color: white;
      border-color: var(--primary-color);
      box-shadow: 0 4px 10px rgba(108, 92, 231, 0.3);
    }
  `]
})
export class ShopComponent implements OnInit {
  productService = inject(ProductService);
  cartService = inject(CartService);

  products: any[] = [];
  filteredProducts: any[] = [];
  categories: string[] = [];
  selectedCategory = '';
  loading = true;
  error = '';

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.filteredProducts = data;
        this.categories = [...new Set(data.map((p: any) => p.category))];
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load products.';
        this.loading = false;
      }
    });
  }

  filterCategory(cat: string) {
    this.selectedCategory = cat;
    if (cat === '') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.products.filter(p => p.category === cat);
    }
  }

  addToCart(product: any) {
    this.cartService.addToCart(product);
  }
}
