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

  getUserName(): string {
  const token = localStorage.getItem("token");
  if (!token) return "";
  try {
    // Türkçe karakterleri (ğ, ş, ı vb.) hatasız okumak için güvenli çözümleme
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const payload = JSON.parse(jsonPayload);
    // .NET'in eklediği Name claim'i
    const nameClaim = payload["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"] 
                   || payload["name"] 
                   || payload["unique_name"];
    return nameClaim || "";
  } catch (error) {
    console.error("Token ayrıştırma hatası", error);
    return "";
  }
}

  getUserId(): number {
    const token = localStorage.getItem("token");
    if (!token) return 0;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const idClaim = payload["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"] 
                   || payload["nameid"] 
                   || payload["sub"];
      return idClaim ? Number(idClaim) : 0;
    } catch (error) {
      console.error("User ID çözümlenemedi", error);
      return 0;
    }
  }


  isAdmin(): boolean{
    const roles = this.getRoles();
    return roles.includes("admin");
  }

  hasRole(rolename: string):boolean {
    const roles = this.getRoles();
    return roles.some(role=>role.toLowerCase() === rolename.toLowerCase());
  }

  canAddProduct():boolean{
    return this.isAdmin()|| this.hasRole("product.add"); 
  }

  canUpdateProduct():boolean{
    return this.isAdmin()|| this.hasRole("product.update");
  }

  canDeleteProduct():boolean{
    return this.isAdmin()|| this.hasRole("product.delete");
  }

  canAddCategory():boolean{
    return this.isAdmin()|| this.hasRole("category.add");
  }

  canUpdateCategory():boolean{
    return this.isAdmin()|| this.hasRole("category.update");
  }

  canDeleteCategory():boolean{
    return this.isAdmin()|| this.hasRole("category.delete");
  }

  canAddImage():boolean{
    return this.isAdmin()|| this.hasRole("image.add");
  }

  canUpdateImage():boolean{
    return this.isAdmin()|| this.hasRole("image.update");
  }

  canDeleteImage():boolean{
    return this.isAdmin()|| this.hasRole("image.delete");
  }

  canAddCustomer():boolean{
    return this.isAdmin()|| this.hasRole("customer.add");
  }

  canUpdateCustomer():boolean{
    return this.isAdmin()|| this.hasRole("customer.update");
  }

  canDeleteCustomer():boolean{
    return this.isAdmin()|| this.hasRole("customer.delete");
  }

  canAddEmployee():boolean{
    return this.isAdmin()|| this.hasRole("employee.add");
  }

  canUpdateEmployee():boolean{
    return this.isAdmin()|| this.hasRole("employee.update");
  }

  canDeleteEmployee():boolean{
    return this.isAdmin()|| this.hasRole("employee.delete");
  }

  canAddOrder():boolean{
    return this.isAdmin()|| this.hasRole("order.add");
  }

  canUpdateOrder():boolean{
    return this.isAdmin()|| this.hasRole("order.update");
  }

  canDeleteOrder():boolean{
    return this.isAdmin()|| this.hasRole("order.delete");
  }

  canAddOrderDetail():boolean{
    return this.isAdmin()|| this.hasRole("orderDetail.add");
  }

  canUpdateOrderDetail():boolean{
    return this.isAdmin()|| this.hasRole("orderDetail.update");
  }

  canDeleteOrderDetail():boolean{
    return this.isAdmin()|| this.hasRole("orderDetail.delete");
  }

  canAddUser():boolean{
    return this.isAdmin()|| this.hasRole("user.add");
  }

  canUpdateUser():boolean{
    return this.isAdmin()|| this.hasRole("user.update");
  }

  canDeleteUser():boolean{
    return this.isAdmin()|| this.hasRole("user.delete");
  }

  canAddUserClaim():boolean{
    return this.isAdmin()|| this.hasRole("userClaim.add");
  }

  canUpdateUserClaim():boolean{
    return this.isAdmin()|| this.hasRole("userClaim.update");
  }

  canDeleteUserClaim():boolean{
    return this.isAdmin()|| this.hasRole("userClaim.delete");
  }

  canAddRole():boolean{
    return this.isAdmin()|| this.hasRole("role.add");
  }

  canUpdateRole():boolean{
    return this.isAdmin()|| this.hasRole("role.update");
  }

  canDeleteRole():boolean{
    return this.isAdmin()|| this.hasRole("role.delete");
  }

  canAddRoleClaim():boolean{
    return this.isAdmin()|| this.hasRole("roleClaim.add");
  }

  canUpdateRoleClaim():boolean{
    return this.isAdmin()|| this.hasRole("roleClaim.update");
  }

  canDeleteRoleClaim():boolean{
    return this.isAdmin()|| this.hasRole("roleClaim.delete");
  }

  canAddUserImage():boolean{
    return this.isAdmin()|| this.hasRole("userImage.add");
  }

  canUpdateUserImage():boolean{
    return this.isAdmin()|| this.hasRole("userImage.update");
  }

  canDeleteUserImage():boolean{
    return this.isAdmin()|| this.hasRole("userImage.delete");
  }


}
