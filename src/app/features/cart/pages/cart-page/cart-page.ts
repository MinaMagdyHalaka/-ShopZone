import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartItem } from '../../models/cart-item.model';
import { CartService } from '../../services/cart';
import { OrderService } from '../../../orders/services/order';
import { AuthService } from '../../../auth/services/auth';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css'
})
export class CartPage implements OnInit {
  private readonly cartService = inject(CartService);
  private readonly orderService = inject(OrderService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  cartItems: CartItem[] = [];
  isLoading = true;
  isPlacingOrder = false;

  ngOnInit(): void {
    this.loadCartItems();
  }

  loadCartItems(): void {
    this.cartService.getCartItems().subscribe({
      next: (items) => {
        this.cartItems = items;
        this.isLoading = false;
      },
      error: () => {
        this.cartItems = [];
        this.isLoading = false;
      }
    });
  }

  updateQuantity(item: CartItem): void {
    if (item.quantity < 1) {
      item.quantity = 1;
    }

    this.cartService.updateQuantity(item.id, item.quantity).subscribe({
      next: () => {
        this.loadCartItems();
      }
    });
  }

  removeItem(itemId: string): void {
    this.cartService.removeFromCart(itemId).subscribe({
      next: () => {
        this.loadCartItems();
      }
    });
  }

  placeOrder(): void {
    if (this.cartItems.length === 0) {
      return;
    }

    const userId = this.authService.getUserId();

    if (!userId) {
      return;
    }

    const order = {
      userId,
      total: this.totalPrice,
      status: 'pending' as const,
      date: new Date().toLocaleDateString(),
      items: this.cartItems.map((item) => ({
        productId: item.productId,
        name: item.name,
        quantity: item.quantity,
        price: item.price
      }))
    };

    this.isPlacingOrder = true;

    this.orderService.placeOrder(order).subscribe({
      next: () => {
        this.cartService.clearCart().subscribe({
          next: () => {
            this.isPlacingOrder = false;
            alert('Order placed successfully.');
            this.loadCartItems();
            this.router.navigate(['/orders']);
          },
          error: () => {
            this.isPlacingOrder = false;
            alert('Order created, but failed to clear cart.');
          }
        });
      },
      error: () => {
        this.isPlacingOrder = false;
        alert('Failed to place order.');
      }
    });
  }

  get totalPrice(): number {
    return this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }
}