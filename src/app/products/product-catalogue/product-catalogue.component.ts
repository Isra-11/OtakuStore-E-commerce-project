import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product/product.service';
import { ProductListComponent } from '../product-list/product-list.component';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../layouts/header/header.component';
import { FooterComponent } from '../../layouts/footer/footer.component';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-catalogue',
  standalone: true,
  imports: [CommonModule, ProductListComponent,FormsModule,HeaderComponent,FooterComponent],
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

  constructor(private productService: ProductService, private route: ActivatedRoute) {}

  ngOnInit() {
    this.allProducts = this.productService.getProducts();
    this.categories = [...new Set(this.allProducts.map(p => p.category))];
    this.route.queryParams.subscribe(params => {
    this.searchTerm = params['q'] || '';
    this.applyFilters();
    });
  }

  applyFilters() {
    let result = [...this.allProducts];

     if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      const isCategory = this.categories.some(
      c => c.toLowerCase() === term
    );

    if (isCategory) {
      result = result.filter(
        p => p.category.toLowerCase() === term
      );
    } else {
      result = result.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
      );
    }
    }

      result = result.filter(p => p.price >= this.minPrice && p.price <= this.maxPrice);

      result = result.filter(p => (p.rating ?? 0) >= this.minRating);

    // Tri
    if (this.sortOption === 'priceAsc')
      result.sort((a, b) => a.price - b.price);
    else if (this.sortOption === 'priceDesc')
      result.sort((a, b) => b.price - a.price);
    else if (this.sortOption === 'rating')
      result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));

    this.filteredProducts = result;
  }


}
