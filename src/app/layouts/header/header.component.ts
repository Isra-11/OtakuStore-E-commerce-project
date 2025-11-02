import { Component,OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart/cart.service';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  searchText: string = '';
  cartCount: number = 0;

  constructor(private router: Router,private cartService: CartService) {}

   ngOnInit() {
    this.cartService.cartCount$.subscribe(count => this.cartCount = count);
  }

  onSearch() {
    if (this.searchText.trim()) {
      console.log('Searching for:', this.searchText);
      this.router.navigate(['/products'], { queryParams: { q: this.searchText } });
    }
  }
}
