import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, forkJoin, Observable, of, switchMap, tap } from 'rxjs';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../../products/models/product.model';
import { AuthService } from '../../auth/services/auth';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);
  private readonly apiUrl = 'http://localhost:3000/cart';

  private readonly cartCountSubject = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCountSubject.asObservable();

  getCartItems(): Observable<CartItem[]> {
    const userId = this.authService.getUserId();
    return this.http.get<CartItem[]>(`${this.apiUrl}?userId=${userId}`);
  }

  loadCartCount(): void {
    this.getCartItems().subscribe({
      next: (items) => {
        const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
        this.cartCountSubject.next(totalCount);
      },
      error: () => {
        this.cartCountSubject.next(0);
      }
    });
  }

  addToCart(product: Product, quantity: number): Observable<CartItem> {
    const userId = this.authService.getUserId();

    return this.http
      .get<CartItem[]>(`${this.apiUrl}?userId=${userId}&productId=${product.id}`)
      .pipe(
        switchMap((existingItems) => {
          if (existingItems.length > 0) {
            const existingItem = existingItems[0];
            const updatedQuantity = existingItem.quantity + quantity;

            return this.http.patch<CartItem>(`${this.apiUrl}/${existingItem.id}`, {
              quantity: updatedQuantity
            });
          }

          const newItem = {
            userId: userId!,
            productId: product.id,
            quantity,
            name: product.name,
            price: product.price
          };

          return this.http.post<CartItem>(this.apiUrl, newItem);
        }),
        tap(() => this.loadCartCount())
      );
  }

  updateQuantity(cartItemId: string, quantity: number): Observable<CartItem> {
    return this.http.patch<CartItem>(`${this.apiUrl}/${cartItemId}`, { quantity }).pipe(
      tap(() => this.loadCartCount())
    );
  }

  removeFromCart(cartItemId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${cartItemId}`).pipe(
      tap(() => this.loadCartCount())
    );
  }

  clearCart(): Observable<void[]> {
    return this.getCartItems().pipe(
      switchMap((items) => {
        if (items.length === 0) {
          return of([]);
        }

        const requests = items.map((item) =>
          this.http.delete<void>(`${this.apiUrl}/${item.id}`)
        );

        return forkJoin(requests);
      }),
      tap(() => this.cartCountSubject.next(0))
    );
  }
}