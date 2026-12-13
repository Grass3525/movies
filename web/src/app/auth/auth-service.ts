import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';

interface LoginResponse {
  key: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8000/api/v1/dj-rest-auth';

  private token = signal<string | null>(localStorage.getItem('token'));
  readonly username = signal<string | null>(localStorage.getItem('username'));
  readonly isLoggedIn = computed(() => !!this.token());

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.API_URL}/login/`, { username, password })
      .pipe(tap(res => this.setSession(res.key, username)));
  }

  logout(): Observable<object> {
    return this.http.post(`${this.API_URL}/logout/`, {});
  }

  getToken(): string | null {
    return this.token();
  }

  setSession(token: string, username: string): void {
    localStorage.setItem('token', token);
    localStorage.setItem('username', username);
    this.token.set(token);
    this.username.set(username);
  }

  clearSession(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.token.set(null);
    this.username.set(null);
  }

  register(username: string, password1: string, password2: string): Observable<object> {
    return this.http.post(`${this.API_URL}/registration/`, { username, password1, password2 });
  }

}
