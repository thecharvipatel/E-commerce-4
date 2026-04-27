import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:5000/api/products';
  private uploadUrl = 'http://localhost:5000/api/upload';

  constructor(private http: HttpClient, private authService: AuthService) {}

  getProducts() {
    return this.http.get<any[]>(this.apiUrl);
  }

  getProduct(id: string) {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  uploadImage(formData: FormData) {
    // No auth needed for upload per our backend, but can add if necessary.
    return this.http.post<any>(this.uploadUrl, formData);
  }

  addProduct(productData: any) {
    const token = this.authService.getToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post<any>(this.apiUrl, productData, { headers });
  }
}
