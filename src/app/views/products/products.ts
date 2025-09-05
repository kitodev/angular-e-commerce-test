import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductStore } from '../../stores/product.store';
import { CartStore } from '../../stores/cart.store';
import { Product } from '../../models/product.model';
import { ProductCardComponent } from '../../components/common/cards/product-card/product-card';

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

  addToCart(event: { product: Product; quantity: number }) {
    const { product, quantity } = event;

    if (quantity < product.minOrderAmount) {
      alert(`Minimum order amount is ${product.minOrderAmount}`);
      return;
    }

    if (quantity > product.availableAmount) {
      alert(`Only ${product.availableAmount} available`);
      return;
    }

    this.cartStore.addToCart(product, quantity);

    product.selectedQuantity = product.minOrderAmount;
  }
}
