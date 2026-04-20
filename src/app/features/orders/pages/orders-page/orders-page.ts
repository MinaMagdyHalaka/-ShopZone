import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Order } from '../../models/order.model';
import { OrderService } from '../../services/order';

@Component({
  selector: 'app-orders-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './orders-page.html',
  styleUrl: './orders-page.css'
})
export class OrdersPage implements OnInit {
  private readonly orderService = inject(OrderService);

  orders: Order[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orderService.getOrders().subscribe({
      next: (response) => {
        this.orders = response;
        this.isLoading = false;
      },
      error: () => {
        this.orders = [];
        this.isLoading = false;
      }
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'pending':
        return 'status pending';
      case 'processing':
        return 'status processing';
      case 'delivered':
        return 'status delivered';
      case 'cancelled':
        return 'status cancelled';
      default:
        return 'status';
    }
  }

  canCancel(status: string): boolean {
    return status === 'pending' || status === 'processing';
  }

  cancelOrder(orderId: string): void {
  this.orderService.cancelOrder(orderId).subscribe({
    next: () => {
      this.loadOrders();
    },
    error: () => {
      alert('Failed to cancel order.');
    }
  });
}

removeOrder(orderId: string): void {
  this.orderService.removeOrder(orderId).subscribe({
    next: () => {
      this.loadOrders();
    },
    error: () => {
      alert('Failed to remove order.');
    }
  });
}
  }
