import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { Router } from '@angular/router';
import { ButtonComponent } from '../../shared/button/button.component';
@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input() product!: Product; 
  @Output() addToCartEvent = new EventEmitter<Product>(); 
  constructor(private router: Router) {}

  addToCart() {
    this.addToCartEvent.emit(this.product);
  }
  goToDetails() {
    this.router.navigate(['/product', this.product.id]);
  }
}
