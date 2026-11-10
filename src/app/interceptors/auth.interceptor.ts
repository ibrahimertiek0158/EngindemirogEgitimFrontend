import { Injectable } from '@angular/core';
import {
  HttpErrorResponse,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  private isRefreshing = false;

  constructor(private authService: AuthService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (this.isAuthRequest(request.url)) {
      return next.handle(request);
    }

    if (this.authService.shouldRefreshToken() && !this.isRefreshing) {
      this.isRefreshing = true;
      return this.authService.refreshToken().pipe(
        switchMap(() => {
          this.isRefreshing = false;
          return next.handle(this.addAccessToken(request));
        }),
        catchError(error => {
          this.isRefreshing = false;
          return throwError(() => error);
        })
      );
    }

    return next.handle(this.addAccessToken(request)).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status !== 401 || this.isRefreshing) {
          return throwError(() => error);
        }

        this.isRefreshing = true;
        return this.authService.refreshToken().pipe(
          switchMap(() => {
            this.isRefreshing = false;
            return next.handle(this.addAccessToken(request));
          }),
          catchError(refreshError => {
            this.isRefreshing = false;
            return throwError(() => refreshError);
          })
        );
      })
    );
  }

  private addAccessToken(request: HttpRequest<unknown>): HttpRequest<unknown> {
    const token = this.authService.getAccessToken();
    return token
      ? request.clone({
          setHeaders: { Authorization: `Bearer ${token}` }
        })
      : request;
  }

  private isAuthRequest(url: string): boolean {
    return url.includes('/api/auth/login') ||
      url.includes('/api/auth/register') ||
      url.includes('/api/auth/refreshtoken') ||
      url.includes('/api/auth/logout');
  }
}
