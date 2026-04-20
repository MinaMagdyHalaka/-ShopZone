import { Injectable } from '@angular/core';
import { CartItem } from '../../features/cart/models/cart-item.model';
import { Order } from '../../features/orders/models/order.model';
import { Product } from '../../features/products/models/product.model';
import { User } from '../../features/auth/models/user.model';

interface ShopZoneData {
  users: User[];
  products: Product[];
  cart: CartItem[];
  orders: Order[];
}

const STORAGE_KEY = 'shopzone-live-data';

const seedData: ShopZoneData = {
  users: [
    {
      id: '1',
      name: 'Mina',
      email: 'mina@shopzone.com',
      password: 'a1234567',
      role: 'user'
    },
    {
      id: '2',
      name: 'Sara',
      email: 'sara@shopzone.com',
      password: 'abcdefgh',
      role: 'admin'
    }
  ],
  products: [
    {
      id: '1',
      name: 'Laptop',
      price: 25000,
      category: 'Electronics',
      stock: 5,
      rating: 4.5,
      image:
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: '2',
      name: 'Headphones',
      price: 1500,
      category: 'Electronics',
      stock: 12,
      rating: 4.2,
      image:
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: '3',
      name: 'T-Shirt',
      price: 350,
      category: 'Fashion',
      stock: 20,
      rating: 4,
      image:
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: '4',
      name: 'Sneakers',
      price: 2200,
      category: 'Fashion',
      stock: 8,
      rating: 4.4,
      image:
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: '5',
      name: 'Blender',
      price: 1800,
      category: 'Home',
      stock: 6,
      rating: 4.1,
      image:
        'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: '6',
      name: 'Football',
      price: 500,
      category: 'Sports',
      stock: 0,
      rating: 4.7,
      image:
        'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=900&q=80'
    }
  ],
  cart: [],
  orders: []
};

@Injectable({
  providedIn: 'root'
})
export class BrowserStoreService {
  get data(): ShopZoneData {
    const storedData = localStorage.getItem(STORAGE_KEY);

    if (!storedData) {
      this.save(seedData);
      return structuredClone(seedData);
    }

    return JSON.parse(storedData) as ShopZoneData;
  }

  save(data: ShopZoneData): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  createId(prefix: string): string {
    return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }
}
