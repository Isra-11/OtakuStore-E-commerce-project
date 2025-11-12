import { Component,OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart/cart.service';
import { AuthService } from '../../services/auth/auth.service';
import { ButtonComponent } from '../../shared/button/button.component';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ButtonComponent],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  searchText: string = '';
  cartCount: number = 0;
  currentUser: any = null;

  constructor(private router: Router,private cartService: CartService, private authService: AuthService ) {}

   ngOnInit() {
    this.cartService.cartCount$.subscribe(count => this.cartCount = count);
    this.currentUser = this.authService.getCurrentUser(); 
  }

  onSearch() {
    if (this.searchText.trim()) {
      console.log('Searching for:', this.searchText);
      this.router.navigate(['/products'], { queryParams: { q: this.searchText } });
    }
  }
  logout() {
    this.authService.logout();
    this.currentUser = null; 
  }
}
