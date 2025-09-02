import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { ApiService } from '../api/axios.config';

/**
 * Service felelős a termékek backend API-ból történő lekéréséért.
 */
@Injectable({ providedIn: 'root' })
export class ProductsService {
  constructor(private api: ApiService) {}

  /**
   * Lekéri a termékek listáját a szerverről.
   * @returns Promise<Product[]> - A termékek tömbje
   */
  getProducts() {
    return this.api.get<Product[]>('/products');
  }
}
