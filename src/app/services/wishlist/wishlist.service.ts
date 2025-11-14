import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private wishlistKey = 'wishlist';

  private wishlistSubject = new BehaviorSubject<Product[]>(this.loadWishlist());
  wishlist$ = this.wishlistSubject.asObservable();

  constructor() {}

  private loadWishlist(): Product[] {
    return JSON.parse(localStorage.getItem(this.wishlistKey) || '[]');
  }

  private saveWishlist(items: Product[]): void {
    localStorage.setItem(this.wishlistKey, JSON.stringify(items));
  }

  isInWishlist(productId: number): boolean {
    return this.wishlistSubject.value.some(item => item.id === productId);
  }

  addToWishlist(product: Product): void {
    const wishlist = this.wishlistSubject.value;

    if (!wishlist.find(p => p.id === product.id)) {
      const updatedList = [...wishlist, product];
      this.saveWishlist(updatedList);
      this.wishlistSubject.next(updatedList);
    }
  }

  removeFromWishlist(productId: number): void {
    const updatedList = this.wishlistSubject.value.filter(item => item.id !== productId);
    this.saveWishlist(updatedList);
    this.wishlistSubject.next(updatedList);
  }

  toggleWishlist(product: Product): void {
    if (this.isInWishlist(product.id)) {
      this.removeFromWishlist(product.id);
    } else {
      this.addToWishlist(product);
    }
  }

  clearWishlist(): void {
    localStorage.removeItem(this.wishlistKey);
    this.wishlistSubject.next([]);
  }
}
