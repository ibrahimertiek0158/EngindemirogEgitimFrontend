import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginModel } from '../models/loginModel';
import { RegisterModel } from '../models/registerModel';
import { SingleResponseModel } from '../models/singleResponseModel';
import { TokenModel } from '../models/tokenModel';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  apiUrl = 'https://localhost:44314/api/auth/';
  constructor(private httpClient: HttpClient) { }

  login(loginModel: LoginModel){
    return this.httpClient.post<SingleResponseModel<TokenModel>>(this.apiUrl + 'login', loginModel);
  }

  register(registerModel: RegisterModel){
    return this.httpClient.post<SingleResponseModel<TokenModel>>(this.apiUrl + 'register', registerModel);
  }

  isAuthenticated(){
    if (localStorage.getItem('token')){
      return true;
    }
    else{
      return false;
    }
  }

  logOut(){
    localStorage.removeItem('token');
  }

  getRoles(): string[]{
    const token= localStorage.getItem("token");
    if(!token) return [];

    try {
      const payload= JSON.parse(atob(token.split('.')[1]));
      const roleClaim = payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] || payload["role"];

      if(!roleClaim) return [];

      return Array.isArray(roleClaim) ? roleClaim : [roleClaim];
    }
    catch (error){
      console.error("Token ayrıştırma hatası", error);
      return [];
    }
  }

  isAdmin(): boolean{
    const roles = this.getRoles();
    return roles.includes("admin");
  }



}
