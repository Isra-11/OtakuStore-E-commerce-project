import { Component, OnInit } from '@angular/core';
import { ProductListComponent } from '../products/product-list/product-list.component';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from "../layouts/header/header.component";
import { FooterComponent } from "../layouts/footer/footer.component";
import { Category } from '../models/cartegory.model';
import { ProductService } from '../services/product/product.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ProductListComponent, CommonModule, HeaderComponent, FooterComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  // Images du carousel
  carouselImages = [
    'assets/images/p1.jpg',
    'assets/images/n1.jpg',
    'assets/images/t2.jpg',
  ];
  currentImageIndex = 0;
  //categories
  categories: Category[] = [];
  
  constructor(private productService:ProductService){}

  ngOnInit() {
    this.categories = this.productService.getCategories();
  }
}
