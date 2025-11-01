import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  searchText: string = '';

  constructor(private router: Router) {}

  onSearch() {
    if (this.searchText.trim()) {
      console.log('Searching for:', this.searchText);
      this.router.navigate(['/products'], { queryParams: { q: this.searchText } });
    }
  }
}
