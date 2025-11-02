import { Injectable } from '@angular/core';
import { Product } from '../../models/product.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartKey = 'cartItems';
  private cartCountSubject = new BehaviorSubject<number>(this.getCartItems().length);
  cartCount$ = this.cartCountSubject.asObservable();
  getCartItems(): Product[] {
    return JSON.parse(localStorage.getItem(this.cartKey) || '[]');
  }

  addToCart(product: Product) {
    const cart = this.getCartItems();
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      // Si le produit existe déjà → on augmente la quantité
      existing.quantity = (existing.quantity || 1) + 1;
    } else {
      // Sinon on l’ajoute avec quantité 1
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem(this.cartKey, JSON.stringify(cart));
    this.cartCountSubject.next(cart.length);
  }

  updateQuantity(product: Product, newQuantity: number) {
    const cart = this.getCartItems();
    const item = cart.find(i => i.id === product.id);

    if (item) {
      item.quantity = newQuantity;
      localStorage.setItem(this.cartKey, JSON.stringify(cart));
      this.cartCountSubject.next(cart.length);
    }
  }

  removeFromCart(productId: number) {
    let cart = this.getCartItems();
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem(this.cartKey, JSON.stringify(cart));
    this.cartCountSubject.next(cart.length);
  }

  clearCart() {
    localStorage.removeItem(this.cartKey);
    this.cartCountSubject.next(0);

  }

  getCartTotal(): number {
    const cart = this.getCartItems();
    return cart.reduce((total, item) => total + item.price * (item.quantity || 1), 0);
  }
}
