import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductStore } from '../../stores/product.store';
import { CartStore } from '../../stores/cart.store';
import { Product } from '../../models/product.model';
import { ProductCardComponent } from '../../components/common/cards/product-card/product-card';

/**
 * ProductsPage - A termékek listáját jeleníti meg,
 * és lehetővé teszi a kosárba helyezést.
 */
@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  templateUrl: './products.html',
  styleUrls: ['./products.scss'],
})
export class ProductsPage implements OnInit {
  private productStore = inject(ProductStore);
  private cartStore = inject(CartStore);

  products = this.productStore.products;
  loading = this.productStore.loading;
  error = this.productStore.error;

  ngOnInit() {
    this.productStore.loadProducts();
  }

  /**
   * Termék kosárba tétele validációval.
   * @param event - { product, quantity }
   */
  addToCart(event: { product: Product; quantity: number }) {
    const { product, quantity } = event;

    // Minimum rendelés ellenőrzése
    if (quantity < product.minOrderAmount) {
      alert(`Minimum order amount is ${product.minOrderAmount}`);
      return;
    }

    // Maximum rendelés ellenőrzése
    if (quantity > product.availableAmount) {
      alert(`Only ${product.availableAmount} available`);
      return;
    }

    this.cartStore.addToCart(product, quantity);

    // Reset quantity vissza a minOrderAmount értékére
    product.selectedQuantity = product.minOrderAmount;
  }
}
