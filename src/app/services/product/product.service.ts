import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../../models/product.model';
import { Category } from '../../models/cartegory.model';
import { PRODUCTS, CATEGORIES } from '../../data/mock-data'; 

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products: Product[] = PRODUCTS;
  private categories: Category[] = CATEGORIES;

  private productsSubject = new BehaviorSubject<Product[]>(this.products);
  products$ = this.productsSubject.asObservable();

  constructor() {}

  getCategories(): Category[] {
    return this.categories;
  }

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  addProduct(product: Product): void {
    this.products.push(product);
    this.productsSubject.next(this.products);
  }

  getFeaturedProducts(): Product[] {
    return this.products.filter(p => p.isFeatured);
  }

  getProductsByCategory(category: string): Product[] {
    return this.products.filter(p => p.category === category);
  }
}
