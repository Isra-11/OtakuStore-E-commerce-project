import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product/product.service';
import { ProductListComponent } from '../product-list/product-list.component';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-product-catalogue',
  standalone: true,
  imports: [CommonModule, ProductListComponent,FormsModule],
  templateUrl: './product-catalogue.component.html',
  styleUrls: ['./product-catalogue.component.css']
})
export class ProductCatalogueComponent implements OnInit {
    Math = Math;
  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = [];
  searchTerm = '';
  minPrice = 0;
  maxPrice = 1000;
  minRating = 0;
  sortOption = 'default';
  currentPage = 1;
  pageSize = 8;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.allProducts = this.productService.getProducts();
    this.categories = [...new Set(this.allProducts.map(p => p.category))];
    this.applyFilters();
  }

  applyFilters() {
    let result = [...this.allProducts];

    if (this.searchTerm)
      result = result.filter(p => p.category === this.searchTerm);

      result = result.filter(p => p.price >= this.minPrice && p.price <= this.maxPrice);

      result = result.filter(p => (p.rating ?? 0) >= this.minRating);

    // Tri
    if (this.sortOption === 'priceAsc')
      result.sort((a, b) => a.price - b.price);
    else if (this.sortOption === 'priceDesc')
      result.sort((a, b) => b.price - a.price);
    else if (this.sortOption === 'rating')
      result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));

    // Pagination
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.filteredProducts = result.slice(start, end);
  }

  changePage(page: number) {
    this.currentPage = page;
    this.applyFilters();
  }
}
