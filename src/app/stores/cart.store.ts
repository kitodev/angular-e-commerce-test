import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';
import { CartItem } from '../models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartStore {
  private items = signal<CartItem[]>([]);

  cartItems = computed(() => this.items());

  totalPrice = computed(() =>
    this.items().reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  );

  totalQuantity = computed(() =>
    this.items().reduce((sum, i) => sum + i.quantity, 0)
  );

  addToCart(product: Product, quantity: number): void {
    if (quantity > product.availableAmount) {
      alert(`Only ${product.availableAmount} available`);
      return;
    }

    this.items.update((items) => {
      const existing = items.find((i) => i.product.id === product.id);

      if (existing) {
        return items.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }

      return [...items, { product, quantity }];
    });

    product.availableAmount -= quantity;
  }

  updateQuantity(productId: string, quantity: number): void {
    this.items.update((items) =>
      items.map((i) =>
        i.product.id === productId ? { ...i, quantity } : i
      )
    );
  }

  removeFromCart(productId: string): void {
    this.items.update((items) => {
      const itemToRemove = items.find((i) => i.product.id === productId);

      if (itemToRemove) {
        itemToRemove.product.availableAmount += itemToRemove.quantity;
      }

      return items.filter((i) => i.product.id !== productId);
    });
  }

  clearCart(): void {
    this.items.set([]);
  }
}
