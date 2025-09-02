import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductsService } from '../services/product.service';

/**
 * Store a termékek állapotának kezelésére (loading, error, products).
 */
@Injectable({ providedIn: 'root' })
export class ProductStore {
  products = signal<Product[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private productService: ProductsService) {}

  /**
   * Termékek betöltése (cache-elt, csak ha még nincs adat).
   */
  async loadProducts() {
    if (this.products().length > 0) return;

    this.loading.set(true);
    this.error.set(null);

    try {
      // Spinner szimuláció
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const data = await this.productService.getProducts();
      this.products.set(data);
    } catch (err: any) {
      this.error.set(err?.message || 'Failed to fetch products');
      this.products.set([]);
    } finally {
      this.loading.set(false);
    }
  }

  /**
   * Csökkenti egy adott termék elérhető mennyiségét.
   * @param productId - a termék azonosítója
   * @param amount - csökkentés mértéke
   */
  decrementProductAmount(productId: string, amount: number) {
    this.products.update((products) =>
      products.map((p) =>
        p.id === productId ? { ...p, availableAmount: p.availableAmount - amount } : p
      )
    );
  }
}
