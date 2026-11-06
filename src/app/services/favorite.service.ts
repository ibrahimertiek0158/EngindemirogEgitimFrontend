import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Favorite } from '../models/favorite';
import { ListResponseModel } from '../models/listResponseModel';
import { ResponseModel } from '../models/responseModel';

@Injectable({
  providedIn: 'root'
})
export class FavoriteService {
  apiUrl = 'https://localhost:44314/api/favorites/';

  constructor(private httpClient: HttpClient) {}

  getFavorites(userId: number): Observable<ListResponseModel<number>> {
    return this.httpClient.get<ListResponseModel<number>>(
      `${this.apiUrl}getbyuser?userId=${userId}`
    );
  }

  add(favorite: Favorite): Observable<ResponseModel> {
    return this.httpClient.post<ResponseModel>(`${this.apiUrl}add`, favorite);
  }

  delete(userId: number, productId: number): Observable<ResponseModel> {
    return this.httpClient.post<ResponseModel>(
      `${this.apiUrl}delete?userId=${userId}&productId=${productId}`,
      {}
    );
  }
}

