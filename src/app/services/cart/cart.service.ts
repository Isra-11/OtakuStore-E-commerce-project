import { Injectable, signal } from '@angular/core';
import { CartItem, Product } from '../../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly CART_STORAGE_KEY = 'anime_shop_cart';

  cartItems = signal<CartItem[]>([]);
  cartCount = signal<number>(0);
  cartTotal = signal<number>(0);

  constructor() {
    this.loadCart();
  }

  private loadCart(): void {
    const stored = localStorage.getItem(this.CART_STORAGE_KEY);
    if (stored) {
      const items = JSON.parse(stored) as CartItem[];
      this.cartItems.set(items);
      this.updateCartMetrics();
    }
  }

  private saveCart(): void {
    localStorage.setItem(this.CART_STORAGE_KEY, JSON.stringify(this.cartItems()));
    this.updateCartMetrics();
  }

  private updateCartMetrics(): void {
    const items = this.cartItems();
    this.cartCount.set(items.reduce((sum, item) => sum + item.quantity, 0));
    this.cartTotal.set(items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0));
  }

  addToCart(product: Product, quantity: number = 1): void {
    const items = [...this.cartItems()];
    const existingIndex = items.findIndex(item => item.product.id === product.id);

    if (existingIndex > -1) {
      items[existingIndex].quantity += quantity;
    } else {
      items.push({ product, quantity });
    }

    this.cartItems.set(items);
    this.saveCart();
  }

  removeFromCart(productId: string): void {
    const items = this.cartItems().filter(item => item.product.id !== productId);
    this.cartItems.set(items);
    this.saveCart();
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    const items = [...this.cartItems()];
    const index = items.findIndex(item => item.product.id === productId);

    if (index > -1) {
      items[index].quantity = quantity;
      this.cartItems.set(items);
      this.saveCart();
    }
  }

  clearCart(): void {
    this.cartItems.set([]);
    localStorage.removeItem(this.CART_STORAGE_KEY);
    this.updateCartMetrics();
  }

  getShippingCost(): number {
    const total = this.cartTotal();
    if (total === 0) return 0;
    if (total > 100) return 0;
    return 5.99;
  }

  getFinalTotal(): number {
    return this.cartTotal() + this.getShippingCost();
  }
}
