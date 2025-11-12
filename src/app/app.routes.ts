import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProductListComponent } from './products/product-list/product-list.component';
import { CartComponent } from './cart/cart.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { UserProfileComponent } from './user/user-profile/user-profile.component';
import { OrderHistoryComponent } from './user/order-history/order-history.component';
import { WishlistComponent } from './user/wishlist/wishlist.component';
import { AddressBookComponent } from './user/address-book/address-book.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'products',
    loadComponent: () => import('./products/product-catalogue/product-catalogue.component')
      .then(m => m.ProductCatalogueComponent)
  },
  { 
    path: 'product/:id', 
    loadComponent: () => import('./products/product-detail/product-detail.component').then(m => m.ProductDetailComponent) 
  },
  { path: 'cart', component: CartComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
  path: 'user',
  children: [
    { path: 'profile', component: UserProfileComponent },
    { path: 'orders', component: OrderHistoryComponent },
    { path: 'wishlist', component: WishlistComponent },
    { path: 'addresses', component: AddressBookComponent },
  ]
}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
