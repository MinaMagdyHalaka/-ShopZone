import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../auth/services/auth';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css'
})
export class HomePage {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  featuredProducts = [
    {
      name: 'Laptop',
      price: '25,000 EGP',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Headphones',
      price: '1,500 EGP',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Sneakers',
      price: '2,200 EGP',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80'
    }
  ];

  startShopping(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/products']);
    } else {
      this.router.navigate(['/login'], {
        state: { message: 'Please log in first to start shopping' }
      });
    }
  }
}