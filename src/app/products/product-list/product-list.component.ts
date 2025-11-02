import { Component, OnInit , Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product/product.service';
import { AuthService } from '../../services/auth/auth.service';
import { Router } from '@angular/router';
import { ProductCardComponent } from '../product-card/product-card.component';
import { CartService } from '../../services/cart/cart.service';
@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  @Input() products: Product[] = [];

  constructor(
    private productService: ProductService,
    private authService: AuthService,
    private router: Router,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.products = this.productService.getProducts();
  }

  onAddToCart(product: Product) {
    if (!this.authService.isLoggedIn()) {
      alert('You must log in first!');
      this.router.navigate(['/login']);
    } else {
      this.cartService.addToCart(product);
      alert(`${product.name} added to cart!`);
    }
  }
}
