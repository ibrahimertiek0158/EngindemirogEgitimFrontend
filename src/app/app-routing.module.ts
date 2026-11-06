import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CategoryComponent } from './components/category/category.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { ProductAddComponent } from './components/product-add/product-add.component';
import { ProductComponent } from './components/product/product.component';
import { CartPageComponent } from './components/cart-page/cart-page.component';
import { LoginGuard } from './guards/login.guard';
import { AdminGuard } from './guards/admin.guard';
import { ProductAddGuard } from './guards/product-add.guard';
import { UserManagementComponent } from './components/user-management/user-management.component';
import { PaymentComponent } from './components/payment/payment.component';
import { FilterComponent } from './components/filter/filter.component';

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'products', component: ProductComponent, canActivate: [LoginGuard], data: { animation: 'ProductsPage' } },
  { path: 'products/category/:categoryId', component: ProductComponent, canActivate: [LoginGuard], data: { animation: 'CategoryPage' } },
  { path: 'products/add', component: ProductAddComponent, canActivate: [LoginGuard, ProductAddGuard], data: { animation: 'ProductAddPage' } },
  { path: 'admin/users', component: UserManagementComponent, canActivate: [AdminGuard], data: { animation: 'UserManagementPage' } },
  { path: 'cart', component: CartPageComponent, canActivate: [LoginGuard], data: { animation: 'CartPage' } },
  { path: 'login', component: LoginComponent, data: { animation: 'LoginPage' } },
  { path: 'register', component: RegisterComponent, data: { animation: 'RegisterPage' } },
  { path: 'payment', component: PaymentComponent, canActivate: [LoginGuard], data: { animation: 'PaymentPage' } },
  { path: 'filter', component: FilterComponent, canActivate:[LoginGuard]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
