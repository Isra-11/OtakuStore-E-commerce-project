import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProductListComponent } from './products/product-list/product-list.component';
import { CartComponent } from './cart/cart.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';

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
  {
    path: 'checkout',
    loadComponent: () =>
      import('./checkout/checkout.component').then((m) => m.CheckoutComponent)
  },
  {
    path: 'order-confirmation',
    loadComponent: () =>
      import('./checkout/order-confirmation/order-confirmation.component').then(
        (m) => m.OrderConfirmationComponent
      )
  },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'user',
    children: [
      {
        path: 'profile',
        loadComponent: () =>
          import('./user/profile/profile.component').then((m) => m.ProfileComponent)
      },
      {
        path: 'orders',
        loadComponent: () =>
          import('./user/order-history/order-history.component').then(
            (m) => m.OrderHistoryComponent
          )
      },
      {
        path: 'wishlist',
        loadComponent: () =>
          import('./user/wishlist/wishlist.component').then((m) => m.WishlistComponent)
      },
      {
        path: 'addresses',
        loadComponent: () =>
          import('./user/address-book/address-book.component').then(
            (m) => m.AddressBookComponent
          )
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
