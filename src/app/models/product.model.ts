/**
 * Product interfész
 * @property id A termék egyedi azonosítója
 * @property name A termék neve
 * @property img A termék képének URL-je
 * @property availableAmount Az elérhető mennyiség
 * @property minOrderAmount A minimum rendelési mennyiség
 * @property price A termék ára
 * @property selectedQuantity A felhasználó által kiválasztott mennyiség (opcionális)
 */
export interface Product {
  id: string;
  name: string;
  img: string;
  availableAmount: number;
  minOrderAmount: number;
  price: number;
  selectedQuantity?: number;
}
