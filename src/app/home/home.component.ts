import { Component, OnInit } from '@angular/core';
import { ProductListComponent } from '../products/product-list/product-list.component';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from "../layouts/header/header.component";
import { FooterComponent } from "../layouts/footer/footer.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ProductListComponent, CommonModule, HeaderComponent, FooterComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  // 🖼️ Images du carousel
  carouselImages = [
    'assets/images/p1.jpg',
    'assets/images/n1.jpg',
    'assets/images/t2.jpg',
  ];
  currentImageIndex = 0;

  // 🏷️ Catégories
  categories = [
    { name: 'T-shirts', image: 'assets/images/n1.jpg' },
    { name: 'Cosplay', image: 'assets/images/cosplay.png' },
    { name: 'Stickers', image: 'assets/images/stickers.jpg' },
    { name: 'Accessories', image: 'assets/images/Accessories.jpg' },
    { name: 'School Bags', image: 'assets/images/School_Bags.jpg' },
    { name: 'Figures', image: 'assets/images/Figures.jpg' },
    { name: 'Manga', image: 'assets/images/Manga.jpg' },
    { name: 'Mugs', image: 'assets/images/Mugs.png' },
    { name: 'Keychains', image: 'assets/images/Keychains.jpg' },
  ];

  ngOnInit() {
 
  }
}
