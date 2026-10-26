import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ListResponseModel } from '../models/listResponseModel';
import { ResponseModel } from '../models/responseModel';
import { User } from '../models/user';
import { OperationClaim } from '../models/operationClaim';
import { UserRolesDto } from '../models/userRolesDto';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  apiUrl = 'https://localhost:44314/api/users/';

  constructor(private httpClient: HttpClient) { }

  getUsers(): Observable<ListResponseModel<User>> {
    return this.httpClient.get<ListResponseModel<User>>(this.apiUrl + 'getall');
  }

  getAllClaims(): Observable<ListResponseModel<OperationClaim>> {
    return this.httpClient.get<ListResponseModel<OperationClaim>>(this.apiUrl + 'getallclaims');
  }

  getClaimsByUser(userId: number): Observable<ListResponseModel<OperationClaim>> {
    return this.httpClient.get<ListResponseModel<OperationClaim>>(this.apiUrl + 'getclaimsbyuser?userId=' + userId);
  }

  updateUserClaims(userRolesDto: UserRolesDto): Observable<ResponseModel> {
    return this.httpClient.post<ResponseModel>(this.apiUrl + 'updateuserclaims', userRolesDto);
  }
}
