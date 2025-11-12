import { Component, OnInit } from '@angular/core';
import { ProductListComponent } from '../products/product-list/product-list.component';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from "../layouts/header/header.component";
import { FooterComponent } from "../layouts/footer/footer.component";
import { Category } from '../models/cartegory.model';
import { ProductService } from '../services/product/product.service';
import { RouterLink, Router } from '@angular/router';
import { Product } from '../models/product.model';
import { ButtonComponent } from '../shared/button/button.component';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ProductListComponent, CommonModule, HeaderComponent, FooterComponent, RouterLink, ButtonComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];

  // Images du carousel
  carouselImages = [
    'assets/images/p1.jpg',
    'assets/images/n1.jpg',
    'assets/images/t2.jpg',
  ];
  currentImageIndex = 0;
  //categories
  categories: Category[] = [];

  constructor(private productService:ProductService,  private router: Router){}

  ngOnInit() {
    this.categories = this.productService.getCategories();
    this.featuredProducts = this.productService.getFeaturedProducts();
    console.log('featured products:', this.featuredProducts)
  }
    goToCategory(categoryName: string) {
    this.router.navigate(['/products'], { queryParams: { q: categoryName } });
  }
}
