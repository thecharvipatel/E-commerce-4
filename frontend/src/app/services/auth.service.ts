import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:5000/api/users';
  
  private userInfoSubject = new BehaviorSubject<any>(this.getUserFromStorage());
  public userInfo$ = this.userInfoSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post<any>(`${this.apiUrl}/login`, { email, password }).pipe(
      tap(res => {
        localStorage.setItem('userInfo', JSON.stringify(res));
        this.userInfoSubject.next(res);
      })
    );
  }

  register(name: string, email: string, password: string) {
    return this.http.post<any>(`${this.apiUrl}/register`, { name, email, password }).pipe(
      tap(res => {
        localStorage.setItem('userInfo', JSON.stringify(res));
        this.userInfoSubject.next(res);
      })
    );
  }

  logout() {
    localStorage.removeItem('userInfo');
    this.userInfoSubject.next(null);
  }

  getUserFromStorage() {
    if (typeof localStorage !== 'undefined') {
      const userInfo = localStorage.getItem('userInfo');
      return userInfo ? JSON.parse(userInfo) : null;
    }
    return null;
  }

  getToken() {
    const user = this.getUserFromStorage();
    return user ? user.token : null;
  }

  isAdmin() {
    const user = this.getUserFromStorage();
    return user && user.isAdmin;
  }
}
