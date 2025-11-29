import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Cart } from './cart/cart';
import { ProductDetails } from './product-details/product-details';
import { Login } from './login/login';
import { Register } from './register/register';
import { Notfound } from './notfound/notfound';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'cart', component: Cart },
  { path: 'productDetails/:id', component: ProductDetails },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: '**', component: Notfound },



];
