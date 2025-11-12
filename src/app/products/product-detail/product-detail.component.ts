import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product/product.service';
import { CartService } from '../../services/cart/cart.service';
import { Product } from '../../models/product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../layouts/header/header.component';
import { FooterComponent } from '../../layouts/footer/footer.component';
import { ButtonComponent } from '../../shared/button/button.component';
@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HeaderComponent, FooterComponent, ButtonComponent],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  similarProducts: Product[] = [];
  selectedImage: string = '';
  quantity: number = 1;
  relatedImages: string[] = [];


  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadProduct(id);
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll en haut à chaque produit
  });
  }

  loadProduct(id: number): void {
    const product = this.productService.getProductById(id);
    if (product) {
      this.product = product;
      
      //Images Table
      const allImages = product.images && product.images.length > 0 
        ? product.images 
        : [product.image];
      
      this.selectedImage = allImages[0];
      
      this.similarProducts = this.productService.getProductsByCategory(product.category)
        .filter(p => p.id !== product.id)
        .slice(0, 4); 
      
      
      this.relatedImages = allImages
        .filter((img) => img !== this.selectedImage) 
        .slice(0, 3); 
      
      
      while (this.relatedImages.length < 3) {
        this.relatedImages.push(this.selectedImage);
      }
    }
  }

  changeImage(img: string): void {
    this.selectedImage = img;
  }

  increaseQuantity(): void {
    this.quantity++;
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) this.quantity--;
  }

  addToCart(): void {
    if (this.product) {
      for (let i = 0; i < this.quantity; i++) {
        this.cartService.addToCart(this.product);
      }
      alert(`${this.quantity} produit(s) ajouté(s) au panier !`);
    }
  }
}
