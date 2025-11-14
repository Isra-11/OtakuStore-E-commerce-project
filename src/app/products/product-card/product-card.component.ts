import { Component, Input, Output, EventEmitter, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { Router } from '@angular/router';
import { ButtonComponent } from '../../shared/button/button.component';
import { WishlistService } from '../../services/wishlist/wishlist.service';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent implements OnInit, OnChanges, OnDestroy {
  @Input() product!: Product; 
  @Output() addToCartEvent = new EventEmitter<Product>(); 
  isFavorite = false;
  private subscription?: Subscription;

  constructor(
    private router: Router,
    private wishlistService: WishlistService
  ) {}

  ngOnInit(): void {
    this.subscription = this.wishlistService.wishlist$.subscribe(() => {
      if (this.product) {
        this.isFavorite = this.wishlistService.isInWishlist(this.product.id);
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['product'] && this.product) {
      this.isFavorite = this.wishlistService.isInWishlist(this.product.id);
    }
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  addToCart() {
    this.addToCartEvent.emit(this.product);
  }
  goToDetails() {
    this.router.navigate(['/product', this.product.id]);
  }

  toggleWishlist(event: Event): void {
    event.stopPropagation();
    if (!this.product) {
      return;
    }
    this.wishlistService.toggleWishlist(this.product);
    this.isFavorite = this.wishlistService.isInWishlist(this.product.id);
  }
}
