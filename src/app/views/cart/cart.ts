import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartStore } from '../../stores/cart.store';
import { ProductCardComponent } from '../../components/common/cards/product-card/product-card';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent, RouterLink],
  templateUrl: './cart.html',
  styleUrls: ['./cart.scss'],
})
export class CartPage implements OnInit {
  private cartStore = inject(CartStore);

  cartItems = this.cartStore.cartItems;
  totalPrice = this.cartStore.totalPrice;
  totalQuantity = this.cartStore.totalQuantity;

  ngOnInit(): void {
    // Itt lehetne API hívás vagy tracking logika
  }

  /** Egy elem eltávolítása a kosárból */
  removeItem(productId: string): void {
    this.cartStore.removeFromCart(productId);
  }

  /** Teljes kosár törlése */
  clearCart(): void {
    this.cartStore.clearCart();
  }
}
