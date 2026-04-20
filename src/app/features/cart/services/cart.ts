import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../../products/models/product.model';
import { AuthService } from '../../auth/services/auth';
import { BrowserStoreService } from '../../../core/services/browser-store';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly authService = inject(AuthService);
  private readonly browserStore = inject(BrowserStoreService);

  private readonly cartCountSubject = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCountSubject.asObservable();

  getCartItems(): Observable<CartItem[]> {
    const userId = this.authService.getUserId();
    return of(this.browserStore.data.cart.filter((item) => item.userId === userId));
  }

  loadCartCount(): void {
    const userId = this.authService.getUserId();
    const totalCount = this.browserStore.data.cart
      .filter((item) => item.userId === userId)
      .reduce((sum, item) => sum + item.quantity, 0);

    this.cartCountSubject.next(totalCount);
  }

  addToCart(product: Product, quantity: number): Observable<CartItem> {
    const userId = this.authService.getUserId();
    const data = this.browserStore.data;
    const existingItem = data.cart.find(
      (item) => item.userId === userId && item.productId === product.id
    );

    if (existingItem) {
      existingItem.quantity += quantity;
      this.browserStore.save(data);
      this.loadCartCount();

      return of(existingItem);
    }

    const newItem: CartItem = {
      id: this.browserStore.createId('cart'),
      userId: userId!,
      productId: product.id,
      quantity,
      name: product.name,
      price: product.price
    };

    data.cart.push(newItem);
    this.browserStore.save(data);
    this.loadCartCount();

    return of(newItem);
  }

  updateQuantity(cartItemId: string, quantity: number): Observable<CartItem> {
    const data = this.browserStore.data;
    const item = data.cart.find((cartItem) => cartItem.id === cartItemId) as CartItem;

    item.quantity = quantity;
    this.browserStore.save(data);
    this.loadCartCount();

    return of(item);
  }

  removeFromCart(cartItemId: string): Observable<void> {
    const data = this.browserStore.data;
    data.cart = data.cart.filter((item) => item.id !== cartItemId);
    this.browserStore.save(data);
    this.loadCartCount();

    return of(void 0);
  }

  clearCart(): Observable<void[]> {
    const userId = this.authService.getUserId();
    const data = this.browserStore.data;
    data.cart = data.cart.filter((item) => item.userId !== userId);
    this.browserStore.save(data);
    this.cartCountSubject.next(0);

    return of([]);
  }
}
