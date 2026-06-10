import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { Products } from './components/products/products';
import { ProductDetails } from './components/product-details/product-details';
import { Profile } from './components/profile/profile';
import { authGuardGuard } from './guards/auth.guard-guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: '/login' 
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuardGuard]
  },
  {
    path: 'products',
    component: Products,
    canActivate: [authGuardGuard]
  },
  { 
    path: 'products/:id', 
    component: ProductDetails,
    canActivate: [authGuardGuard]
  },
  {
    path: 'profile',
    component: Profile,
    canActivate: [authGuardGuard]
  }
];
