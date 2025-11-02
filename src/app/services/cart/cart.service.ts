import { Injectable } from '@angular/core';
import { Product } from '../../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartKey = 'cartItems';

  getCartItems(): Product[] {
    return JSON.parse(localStorage.getItem(this.cartKey) || '[]');
  }

  addToCart(product: Product) {
    const cart = this.getCartItems();
    cart.push(product);
    localStorage.setItem(this.cartKey, JSON.stringify(cart));
  }

  removeFromCart(productId: number) {
    let cart = this.getCartItems();
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem(this.cartKey, JSON.stringify(cart));
  }

  clearCart() {
    localStorage.removeItem(this.cartKey);
  }

  getCartTotal(): number {
    return this.getCartItems().reduce((total, item) => total + item.price, 0);
  }
}
