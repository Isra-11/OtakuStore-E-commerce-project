import { Injectable } from '@angular/core';
import { Product } from '../../models/product.model';
import { BehaviorSubject } from 'rxjs';
import { AuthService } from '../auth/auth.service'; 

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartCountSubject = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCountSubject.asObservable();

  constructor(private authService: AuthService) {
    this.cartCountSubject.next(this.getCartItems().length);
  }

  // unique key
  private getCartKey(): string {
    const currentUser = this.authService.getCurrentUser();
    return currentUser ? `cartItems_${currentUser.email}` : 'cartItems_guest';
  }

  getCartItems(): Product[] {
    return JSON.parse(localStorage.getItem(this.getCartKey()) || '[]');
  }

  addToCart(product: Product) {
    const cart = this.getCartItems();
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      existing.quantity = (existing.quantity || 1) + 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem(this.getCartKey(), JSON.stringify(cart));
    this.cartCountSubject.next(cart.length);
  }

  updateQuantity(product: Product, newQuantity: number) {
    const cart = this.getCartItems();
    const item = cart.find(i => i.id === product.id);

    if (item) {
      item.quantity = newQuantity;
      localStorage.setItem(this.getCartKey(), JSON.stringify(cart));
      this.cartCountSubject.next(cart.length);
    }
  }

  removeFromCart(productId: number) {
    let cart = this.getCartItems();
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem(this.getCartKey(), JSON.stringify(cart));
    this.cartCountSubject.next(cart.length);
  }

  clearCart() {
    localStorage.removeItem(this.getCartKey());
    this.cartCountSubject.next(0);
  }

  getCartTotal(): number {
    const cart = this.getCartItems();
    return cart.reduce((total, item) => total + item.price * (item.quantity || 1), 0);
  }
}
