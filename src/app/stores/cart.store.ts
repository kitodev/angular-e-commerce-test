import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';
import { CartItem } from '../models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartStore {
  /** A kosár elemei (reactív signal) */
  private items = signal<CartItem[]>([]);

  /** Kosár elemei - csak olvasható */
  cartItems = computed(() => this.items());

  /** Kosár teljes ára */
  totalPrice = computed(() =>
    this.items().reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  );

  /** Kosárban lévő összmennyiség */
  totalQuantity = computed(() =>
    this.items().reduce((sum, i) => sum + i.quantity, 0)
  );

  /**
   * Termék hozzáadása a kosárhoz
   * @param product Termék objektum
   * @param quantity Hozzáadni kívánt mennyiség
   */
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

    // Csökkentjük a raktárkészletet
    product.availableAmount -= quantity;
  }

  /**
   * Termék mennyiségének frissítése a kosárban
   * @param productId Termék azonosító
   * @param quantity Új mennyiség
   */
  updateQuantity(productId: string, quantity: number): void {
    this.items.update((items) =>
      items.map((i) =>
        i.product.id === productId ? { ...i, quantity } : i
      )
    );
  }

  /**
   * Termék eltávolítása a kosárból
   * Visszaadja a készlethez a mennyiséget
   * @param productId Termék azonosító
   */
  removeFromCart(productId: string): void {
    this.items.update((items) => {
      const itemToRemove = items.find((i) => i.product.id === productId);

      if (itemToRemove) {
        itemToRemove.product.availableAmount += itemToRemove.quantity;
      }

      return items.filter((i) => i.product.id !== productId);
    });
  }

  /** Kosár teljes ürítése */
  clearCart(): void {
    this.items.set([]);
  }
}
