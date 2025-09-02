import { Routes } from '@angular/router';
import { HomePage } from './views/home/home';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'products',
    loadComponent: () => import('./views/products/products').then((m) => m.ProductsPage),
  },
  {
    path: 'cart',
    loadComponent: () => import('./views/cart/cart').then((m) => m.CartPage),
  },
];
