import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class ProductAddGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private toastrService: ToastrService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

    if (!this.authService.isAuthenticated()) {
      this.toastrService.error('Lütfen önce giriş yapınız.', 'Erişim Reddedildi.');
      this.router.navigate(['/login']);
      return false;
    }

    if (!this.authService.canAddProduct()) {
      this.toastrService.error('Ürün ekleme yetkiniz bulunmamaktadır.', 'Erişim Reddedildi.');
      this.router.navigate(['/products']);
      return false;
    }

    return true;
  }
}
