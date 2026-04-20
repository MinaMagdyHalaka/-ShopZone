import { Routes } from '@angular/router';

import { HomePage } from './features/home/pages/home-page/home-page';
import { Login } from './features/auth/pages/login/login';
import { Register } from './features/auth/pages/register/register';

import { ProductList } from './features/products/pages/product-list/product-list';
import { ProductDetail } from './features/products/pages/product-detail/product-detail';

import { CartPage } from './features/cart/pages/cart-page/cart-page';
import { OrdersPage } from './features/orders/pages/orders-page/orders-page';
import { ProfilePage } from './features/profile/pages/profile-page/profile-page';

import { NotFound } from './shared/components/not-found/not-found';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', component: HomePage },

  { path: 'login', component: Login },
  { path: 'register', component: Register },

  { path: 'products', component: ProductList },
  { path: 'products/:id', component: ProductDetail },

  { path: 'cart', component: CartPage, canActivate: [authGuard] },
  { path: 'orders', component: OrdersPage, canActivate: [authGuard] },
  { path: 'profile', component: ProfilePage, canActivate: [authGuard] },

  { path: '**', component: NotFound }
];