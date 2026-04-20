import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product';
import { CartService } from '../../../cart/services/cart';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);

  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = [];

  searchTerm = '';
  selectedCategory = 'All';
  isLoading = true;
  successMessage = '';

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe({
      next: (response) => {
        this.products = response;
        this.filteredProducts = response;
        this.categories = [...new Set(response.map(product => product.category))];
        this.isLoading = false;
      },
      error: () => {
        this.products = [];
        this.filteredProducts = [];
        this.isLoading = false;
      }
    });
  }

  filterProducts(): void {
    this.filteredProducts = this.products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(this.searchTerm.toLowerCase());

      const matchesCategory =
        this.selectedCategory === 'All' ||
        product.category === this.selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product, 1).subscribe({
      next: () => {
        this.successMessage = `${product.name} added to cart`;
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