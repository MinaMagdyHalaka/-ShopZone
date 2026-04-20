import { CommonModule } from '@angular/common';
import { Component, DoCheck, OnInit, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../features/auth/services/auth';
import { User } from '../../../features/auth/models/user.model';
import { CartService } from '../../../features/cart/services/cart';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit, DoCheck {
  private readonly authService = inject(AuthService);
  private readonly cartService = inject(CartService);

  isLoggedIn = false;
  currentUser: User | null = null;
  cartCount = 0;

  ngOnInit(): void {
    this.cartService.cartCount$.subscribe({
      next: (count) => {
        this.cartCount = count;
      }
    });

    if (this.authService.isLoggedIn()) {
      this.cartService.loadCartCount();
    }
  }

  ngDoCheck(): void {
    const wasLoggedIn = this.isLoggedIn;

    this.isLoggedIn = this.authService.isLoggedIn();
    this.currentUser = this.authService.getCurrentUser();

    if (!wasLoggedIn && this.isLoggedIn) {
      this.cartService.loadCartCount();
    }

    if (!this.isLoggedIn) {
      this.cartCount = 0;
    }
  }

  logout(): void {
    this.authService.logout();
    this.cartCount = 0;
  }
}