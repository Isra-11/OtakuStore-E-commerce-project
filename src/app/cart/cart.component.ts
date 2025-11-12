import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../models/product.model';
import { CartService } from '../services/cart/cart.service';
import { CommonModule } from '@angular/common'; 
import { HeaderComponent } from '../layouts/header/header.component';
import { FooterComponent } from '../layouts/footer/footer.component';
import { AuthService } from '../services/auth/auth.service';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '../shared/button/button.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, HeaderComponent, FooterComponent, RouterLink, ButtonComponent],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: Product[] = [];
  shippingCost: number = 10; 
  subtotal: number = 0;
  total: number = 0;

  constructor(private cartService: CartService, private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.cartItems = this.cartService.getCartItems();
    this.calculateTotals();
  }

  calculateTotals(): void {
    this.subtotal = this.cartItems.reduce(
      (sum, item) => sum + item.price * (item.quantity || 1),
      0
    );
    this.shippingCost = this.subtotal >= 100 ? 0 : 10;
    this.total = this.subtotal + this.shippingCost;
  }

  updateQuantity(product: Product, event: any): void {
    const newQuantity = parseInt(event.target.value);
    if (newQuantity > 0) {
      this.cartService.updateQuantity(product, newQuantity);
      this.loadCart();
    }
  }

  removeItem(product: Product): void {
    this.cartService.removeFromCart(product.id);
    this.loadCart();
  }

  proceedToCheckout(): void {
    if (!this.authService.isLoggedIn()) {
      alert('You must log in first!');
      this.router.navigate(['/login']);
    }else{
      alert('Proceeding to payment...');
      this.router.navigate(['/checkout']);
    }
  }
}
