# 🛒 Angular E-commerce Demo

**Projekt célja:**  
Egyszerű front-end e-commerce alkalmazás Angular keretrendszerben, a termékek listázására és kosár funkciók kezelésére.

---

## 📌 Features / Funkciók

### Termékek listázása (`/products` oldal)
- Termékek képe, neve, ára, elérhető mennyisége, minimum rendelési mennyiség megjelenítése.
- Kosárba helyezés különböző mennyiségekkel, `minOrderAmount` figyelembevételével.
- Hozzáadáskor a `availableAmount` automatikusan csökken.
- Nem lehet többet rendelni, mint ami elérhető.

### Kosár oldal (`/cart` oldal)
- Kosár tartalmának listázása, minden termék mennyiségével.
- Összesített mennyiség és ár számítása.
- Termékek eltávolítása a kosárból és mennyiség visszaállítása az elérhető termékekhez.

### Általános
- Responsive design minden képernyőmérethez.
- Clean, reusable code Angular 20 syntax használatával.
- Modern SCSS változók és typography rendszer (`Urbanist` font, spacing és color scale).

---

## 📦 Tech Stack

- **Angular 20** (standalone components, signals, computed)  
- **TypeScript 5**  
- **SCSS** (variables, BEM-style class naming)  
- **API:** `https://63c10327716562671870f959.mockapi.io/products`  
- **State management:** Signals (`ProductStore`, `CartStore`)  

---


## ⚡ Usage / Telepítés

### Projekt klónozása
```bash
git clone <repo-url>
cd angular-ecommerce-demo
```

### Alkalmazás indítása
```bash
ng serve
```

### 🧩 State Management

#### ProductStore
- Kezeli a termékek listázását az API-ból.
- Fő függvények: `loadProducts()`, `decrementProductAmount()`

#### CartStore
- Kosár állapotának tárolása, quantity és total számítások.
- Fő függvények: `addToCart()`, `updateQuantity()`, `removeFromCart()`, `clearCart()`

---

### 📐 Styling
- SCSS változók (`variables.scss`)
- Color system, spacing scale, typography, font-family
- BEM naming convention a komponensekhez
- Responsive grid minden listában (auto-fit + minmax)

---

### ✅ Remaining / Teendők
- Unit és e2e tesztek (Jest/Karma + Cypress)
- Részletes dokumentáció a funkciókhoz

---



