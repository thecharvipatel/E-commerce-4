import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="max-width: 600px; margin: 0 auto;" class="card">
      <h1 style="margin-bottom: 20px;">Add New Product</h1>
      
      <div *ngIf="error" style="color: var(--danger); margin-bottom: 15px;">{{error}}</div>
      <div *ngIf="successMsg" style="color: var(--success); margin-bottom: 15px;">{{successMsg}}</div>

      <form (ngSubmit)="submitProduct()">
        <div class="form-group">
          <label>Product Name</label>
          <input type="text" class="form-control" [(ngModel)]="name" name="name" required>
        </div>
        
        <div class="form-group">
          <label>Price ($)</label>
          <input type="number" class="form-control" [(ngModel)]="price" name="price" required>
        </div>

        <div class="form-group">
          <label>Category</label>
          <input type="text" class="form-control" [(ngModel)]="category" name="category" required>
        </div>

        <div class="form-group">
          <label>Count In Stock</label>
          <input type="number" class="form-control" [(ngModel)]="countInStock" name="countInStock" required>
        </div>

        <div class="form-group">
          <label>Image Upload</label>
          <input type="file" class="form-control" (change)="onFileSelected($event)">
          <div *ngIf="uploading" style="font-size: 0.8rem; color: #636e72; margin-top: 5px;">Uploading image...</div>
          <img *ngIf="image" [src]="'http://localhost:5000' + image" style="max-width: 100px; margin-top: 10px; border-radius: 4px;">
        </div>

        <div class="form-group">
          <label>Description</label>
          <textarea class="form-control" [(ngModel)]="description" name="description" rows="4" required></textarea>
        </div>

        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 15px;" [disabled]="loading || uploading">
          {{ loading ? 'Saving...' : 'Add Product' }}
        </button>
      </form>
    </div>
  `
})
export class AddProductComponent {
  productService = inject(ProductService);
  router = inject(Router);

  name = '';
  price = 0;
  category = '';
  countInStock = 0;
  image = '';
  description = '';
  
  error = '';
  successMsg = '';
  loading = false;
  uploading = false;

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append('image', file);
      
      this.uploading = true;
      this.productService.uploadImage(formData).subscribe({
        next: (res) => {
          this.image = res; // e.g. /uploads/image-123.jpg
          this.uploading = false;
        },
        error: (err) => {
          this.error = 'Image upload failed: ' + (err.error || err.message);
          this.uploading = false;
        }
      });
    }
  }

  submitProduct() {
    this.loading = true;
    this.error = '';
    this.successMsg = '';

    const productData = {
      name: this.name,
      price: this.price,
      category: this.category,
      countInStock: this.countInStock,
      image: this.image,
      description: this.description
    };

    this.productService.addProduct(productData).subscribe({
      next: (res) => {
        this.loading = false;
        this.successMsg = 'Product added successfully!';
        setTimeout(() => this.router.navigate(['/admin']), 1500);
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Failed to add product: ' + (err.error?.message || err.message);
      }
    });
  }
}
