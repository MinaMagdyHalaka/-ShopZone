import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Order } from '../models/order.model';
import { AuthService } from '../../auth/services/auth';
import { BrowserStoreService } from '../../../core/services/browser-store';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private readonly authService = inject(AuthService);
  private readonly browserStore = inject(BrowserStoreService);

  getOrders(): Observable<Order[]> {
    const userId = this.authService.getUserId();
    return of(this.browserStore.data.orders.filter((order) => order.userId === userId));
  }

  placeOrder(order: Omit<Order, 'id'>): Observable<Order> {
    const data = this.browserStore.data;
    const newOrder: Order = {
      ...order,
      id: this.browserStore.createId('order')
    };

    data.orders.unshift(newOrder);
    this.browserStore.save(data);

    return of(newOrder);
  }

  cancelOrder(orderId: string): Observable<Order> {
    const data = this.browserStore.data;
    const order = data.orders.find((item) => item.id === orderId) as Order;

    order.status = 'cancelled';
    this.browserStore.save(data);

    return of(order);
  }

  removeOrder(orderId: string): Observable<void> {
    const data = this.browserStore.data;
    data.orders = data.orders.filter((order) => order.id !== orderId);
    this.browserStore.save(data);

    return of(void 0);
  }
}
