import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  private isLoggedInSubject = new BehaviorSubject<boolean>(
    this.isBrowser && localStorage.getItem('isLoggedIn') === 'true'
  );

  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  login() {
    if (this.isBrowser) {
      localStorage.setItem('isLoggedIn', 'true');
    }
    this.isLoggedInSubject.next(true);
  }

  logout() {
    if (this.isBrowser) {
      localStorage.setItem('isLoggedIn', 'false');
    }
    this.isLoggedInSubject.next(false);
  }

  get isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
  }
}
