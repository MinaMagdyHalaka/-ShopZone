import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product';
import { CartService } from '../../../cart/services/cart';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);

  product: Product | null = null;
  quantity = 1;
  isLoading = true;
  errorMessage = '';
  successMessage = '';

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.errorMessage = 'Invalid product ID';
      this.isLoading = false;
      return;
    }

    this.productService.getProductById(id).subscribe({
      next: (response) => {
        this.product = response;
        this.isLoading = false;

        if (this.product.stock === 0) {
          this.quantity = 0;
        }
      },
      error: () => {
        this.errorMessage = 'Product not found';
        this.isLoading = false;
      }
    });
  }

  get isQuantityInvalid(): boolean {
    if (!this.product) {
      return true;
    }

    return this.quantity < 1 || this.quantity > this.product.stock;
  }

  addToCart(): void {
    if (!this.product || this.product.stock === 0 || this.isQuantityInvalid) {
      return;
    }

    this.cartService.addToCart(this.product, this.quantity).subscribe({
      next: () => {
        this.successMessage = `${this.quantity} x ${this.product?.name} added to cart`;
        setTimeout(() => {
          this.successMessage = '';
        }, 2000);
      },
      error: () => {
        this.successMessage = 'Failed to add product to cart';
        setTimeout(() => {
          this.successMessage = '';
        }, 2000);
      }
    });
  }
}