import { Injectable, inject } from '@angular/core';
import { userData } from '../models/user.model';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { profileData } from '../models/profile.model';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private currentUser$ = new BehaviorSubject<userData | null>(null);
  user$ = this.currentUser$.asObservable();
  
  client = inject(HttpClient);
  router = inject(Router);

  constructor() {
    const savedUser = localStorage.getItem('user_session');
    if (savedUser) {
      this.currentUser$.next(JSON.parse(savedUser));
    }
  }

  setSession(user: userData) {
    localStorage.setItem('user_session', JSON.stringify(user));
    localStorage.setItem('token', user.accessToken);
    this.currentUser$.next(user);
  }

  getUser(): userData | null {
    return this.currentUser$.value;
  }

  login(username: string, password: string): Observable<userData> {
    return this.client.post<userData>('https://dummyjson.com/auth/login', {
      username: username,
      password: password
    }).pipe(
      tap((res) => {
        this.setSession(res);
      }),
      catchError((err) => {
        console.error('Login API error:', err);
        return throwError(() => err);
      })
    );
  }

  isAuthenticated(): boolean {
    return this.currentUser$.value !== null;
  }

  getProfile(): Observable<profileData> {
    return this.client.get<profileData>('https://dummyjson.com/auth/me').pipe(
      catchError((err) => {
        console.error('Profile API error:', err);
        return throwError(() => err);
      })
    );
  }

  logout() {
    localStorage.removeItem('user_session');
    localStorage.removeItem('token');
    this.currentUser$.next(null);
  }
}
