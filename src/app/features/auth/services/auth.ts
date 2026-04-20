import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { User } from '../models/user.model';
import { BrowserStoreService } from '../../../core/services/browser-store';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly router = inject(Router);
  private readonly browserStore = inject(BrowserStoreService);

  login(email: string, password: string): Observable<User[]> {
    const users = this.browserStore.data.users.filter(
      (user) => user.email === email && user.password === password
    );

    return of(users);
  }

  register(user: Omit<User, 'id'> & { password: string }): Observable<User> {
    const data = this.browserStore.data;
    const emailExists = data.users.some(
      (storedUser) => storedUser.email.toLowerCase() === user.email.toLowerCase()
    );

    if (emailExists) {
      return throwError(() => new Error('Email already exists'));
    }

    const newUser: User = {
      ...user,
      id: this.browserStore.createId('user')
    };

    data.users.push(newUser);
    this.browserStore.save(data);

    return of(newUser);
  }

  logout(): void {
    localStorage.removeItem('userId');
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    const userId = localStorage.getItem('userId');
    return !!userId && userId.trim() !== '';
  }

  getCurrentUser(): User | null {
    const storedUser = localStorage.getItem('currentUser');
    return storedUser ? JSON.parse(storedUser) as User : null;
  }

 getUserId(): string | null {
  return localStorage.getItem('userId');
}
}
