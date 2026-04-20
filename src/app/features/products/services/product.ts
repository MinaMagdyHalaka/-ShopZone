import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';
import { BrowserStoreService } from '../../../core/services/browser-store';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly browserStore = inject(BrowserStoreService);

  getAllProducts(): Observable<Product[]> {
    return of(this.browserStore.data.products);
  }

  getProductById(id: string): Observable<Product> {
    const product = this.browserStore.data.products.find((item) => item.id === id);
    return of(product as Product);
  }

  getByCategory(category: string): Observable<Product[]> {
    const products = this.browserStore.data.products.filter(
      (product) => product.category === category
    );
    return of(products);
  }
}
