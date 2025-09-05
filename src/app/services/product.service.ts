import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { ApiService } from '../api/axios.config';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  constructor(private api: ApiService) {}

  getProducts() {
    return this.api.get<Product[]>('/products');
  }
}
