import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

const API = 'http://localhost:5000/api/auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  register(data: { name: string; email: string; password: string }): Observable<any> {
    return this.http.post(`${API}/register`, data).pipe(tap((res: any) => this.storeSession(res)));
  }

  login(data: { email: string; password: string }): Observable<any> {
    return this.http.post(`${API}/login`, data).pipe(tap((res: any) => this.storeSession(res)));
  }

  storeSession(res: any) {
    localStorage.setItem('mp_token', res.token);
    localStorage.setItem('mp_user', JSON.stringify(res.user));
  }

  logout() {
    localStorage.removeItem('mp_token');
    localStorage.removeItem('mp_user');
  }

  getUser(): any {
    return JSON.parse(localStorage.getItem('mp_user') || 'null');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('mp_token');
  }
}
