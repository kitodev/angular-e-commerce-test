import { Component, Input, Output, EventEmitter, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../../../models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.scss'],
})
export class ProductCardComponent {
  product = input.required<Product>();
  isCart = input<boolean>(false);
  quantity = input<number>(0);

  addToCartEvent = output<{ product: Product; quantity: number }>();
  removeFromCartEvent = output<Product>();

  ngOnInit() {
    // Ha a selectedQuantity nincs beállítva, állítsuk be a minOrderAmount-ra
    const product = this.product();
    if (product && (product.selectedQuantity === undefined || product.selectedQuantity === null)) {
      product.selectedQuantity = product.minOrderAmount;
    }
  }
}
