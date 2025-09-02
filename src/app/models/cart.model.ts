import { Product } from "./product.model";

/**
 * A kosárban szereplő tétel modellje.
 * @property product A termék objektum
 * @property quantity Hány darab van a kosárban
 */
export interface CartItem {
  product: Product;
  quantity: number;
}
